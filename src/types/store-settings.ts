import type { DiscountType } from "@/types/coupon";
import type { GeneralSettings, LegalSettings, SeoSettings, SocialSettings, StorefrontSettings } from "@/types/setting";
import type { PublicMenus } from "@/types/menu";
import type { ShopByCategorySettings } from "@/types/shop-by-category";
import type { PublicPaymentMethod } from "@/types/store-checkout";

export type PublicGeneralSettings = GeneralSettings & {
  logo: string | null;
  darkLogo: string | null;
  favicon: string | null;
};

export type PublicSeoSettings = Pick<SeoSettings, "metaTitle" | "metaDescription" | "titleTemplate" | "allowIndexing" | "robotsTxt"> & { ogImage: string | null };

export type PublicTracking = { gaMeasurementId: string; gtmId: string; metaPixelId: string; searchConsoleCode: string };

export type PublicStoreSettings = {
  general: PublicGeneralSettings;
  social: SocialSettings;
  seo: PublicSeoSettings;
  tracking: PublicTracking;
  paymentMethods: PublicPaymentMethod[];
  storefront: StorefrontSettings;
  menus: PublicMenus;
  shopByCategory: ShopByCategorySettings;
};

export type PublicLegalPages = LegalSettings & { updatedAt: string | null };

export type PublicCoupon = {
  id: string;
  code: string;
  discountType: DiscountType;
  scope: "ALL" | "PRODUCTS" | "CATEGORIES";
  discountValue: string;
  maxDiscountAmount: string | null;
  minOrderAmount: string | null;
  expiresAt: string | null;
};

export type StoreContact = {
  storeName: string;
  phone: { display: string; href: string } | null;
  whatsapp: { display: string; href: string; number: string } | null;
  email: string;
  hours: string;
  address: string;
  mapUrl: string;
};
