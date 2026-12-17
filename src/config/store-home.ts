export type HomeBanner = { image: string; alt: string; href: string };

export type HeroBannerItem = HomeBanner & { id: string };

export type HeroTile = HeroBannerItem & { wide?: boolean };

export type HomeCategory = { id: string; name: string; href: string; image: string | null };

export type HomeBrand = { name: string; href: string; logo: string | null; color: string };

export const HERO_AUTOPLAY_MS = 5000;

export const HERO_BANNER_CATEGORIES = {
  slider: "slider",
  top: "Hero Right Top",
  left: "left-image",
  right: "right-image",
};

export const BANNER_ALT_MIN = 5;
export const BANNER_ALT_FALLBACK = "Imported chocolate offers at ChocoFest BD";

export const HERO_FALLBACK_HREF = "/shop";

export const HOME_BANNER_CATEGORIES = {
  promo: "promo",
  /** Banners → "offer" category: the big image in Offer For You */
  offer: "offer",
};

export const PROMO_BANNER_LIMIT = 3;

export const BRAND_GRID_LIMIT = 8;

export const BRAND_TEXT_COLORS = ["#c8102e", "#b38b2d", "#5b2d91", "#e01a22", "#c48d00", "#e2231a", "#6e5216", "#7b68c4"];

export const BEST_SELLING = {
  title: "Best Selling Products",
  /** Products come from this collection (Catalog → Collections), in its order */
  collectionSlug: "best-selling-products",
  ribbon: "Best Selling",
  count: 6,
};

export const OFFER_FOR_YOU = {
  id: "ofy-h",
  title: "Offer For You",
  subtitle: "Hand-picked savings on our most-loved products.",
  /** Products come from this collection (Catalog → Collections), in its order */
  collectionSlug: "offer-for-you",
  count: 6,
};

export const CATEGORY_SECTION = { title: "Shop by category", moreLabel: "All categories", moreHref: "/shop" };

export const BRAND_SECTION = { title: "Shop by brand", moreLabel: "All brands", moreHref: "/brands" };
