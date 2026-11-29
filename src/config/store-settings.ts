import type { PublicLegalPages, PublicStoreSettings } from "@/types/store-settings";

export const STORE_SETTINGS_TAG = "store-settings";

export const STORE_FAQS_TAG = "store-faqs";

export const STORE_COUPONS_TAG = "store-coupons";

export const EMPTY_STORE_SETTINGS: PublicStoreSettings = {
  general: {
    storeName: "",
    tagline: "",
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
    headerLinks: [],
    mobileLinks: [],
    footerGroups: [],
    trustItems: [],
    productTrustItems: [],
    homeRails: [],
  },
};

export const EMPTY_LEGAL_PAGES: PublicLegalPages = {
  terms: "",
  privacyPolicy: "",
  returnPolicy: "",
  deliveryPolicy: "",
  updatedAt: null,
};
