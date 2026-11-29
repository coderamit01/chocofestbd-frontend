import type { PublicLegalPages, PublicStoreSettings } from "@/types/store-settings";

export const STORE_SETTINGS_TAG = "store-settings";

export const STORE_FAQS_TAG = "store-faqs";

export const STORE_COUPONS_TAG = "store-coupons";

export const EMPTY_STORE_SETTINGS: PublicStoreSettings = {
  general: {
    storeName: "",
    tagline: "",
    footerText: "",
    phone: "",
    whatsapp: "",
    email: "",
    address: "",
    mapUrl: "",
    businessHours: "",
    copyright: "",
    logo: null,
    darkLogo: null,
    favicon: null,
  },
  social: { facebook: "", instagram: "", youtube: "", tiktok: "", messenger: "" },
  paymentMethods: [],
  storefront: {
    announcements: [],
    announcementTrust: "",
    popularSearches: [],
    mobileLinks: [],
    trustItems: [],
    productTrustItems: [],
    homeRails: [],
  },
  menus: { header: [], footer: [] },
  shopByCategory: { categoryIds: [] },
};

export const EMPTY_LEGAL_PAGES: PublicLegalPages = {
  terms: "",
  privacyPolicy: "",
  returnPolicy: "",
  deliveryPolicy: "",
  updatedAt: null,
};
