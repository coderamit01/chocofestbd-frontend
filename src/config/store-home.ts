export type HomeBanner = { image: string; alt: string; href: string };

export type HeroBannerItem = HomeBanner & { id: string };

export type HeroTile = HeroBannerItem & { wide?: boolean };

export type HomeCategory = { id: string; name: string; href: string; image: string | null };

export type HomeBrand = { name: string; href: string; color: string };

export const HERO_AUTOPLAY_MS = 5000;

export const HERO_BANNER_CATEGORIES = {
  slider: "slider",
  top: "Hero Right Top",
  left: "left-image",
  right: "right-image",
};

export const HERO_FALLBACK_HREF = "/shop";

export const HOME_BRANDS: HomeBrand[] = [
  { name: "Lindt", href: "/category/lindt", color: "#c8102e" },
  { name: "Ferrero", href: "/category/ferrero", color: "#b38b2d" },
  { name: "Cadbury", href: "/category/cadbury", color: "#5b2d91" },
  { name: "Nestlé", href: "/category/nestle", color: "#e01a22" },
  { name: "Toblerone", href: "/category/toblerone", color: "#c48d00" },
  { name: "Kinder", href: "/category/kinder", color: "#e2231a" },
  { name: "Godiva", href: "/category/godiva", color: "#6e5216" },
  { name: "Milka", href: "/category/milka", color: "#7b68c4" },
];

export const BEST_SELLING = {
  title: "Best Selling Products",
  ribbon: "Best Selling",
  count: 6,
  ribbonCount: 3,
};

export const OFFER_FOR_YOU = {
  id: "ofy-h",
  title: "Offer For You",
  subtitle: "Hand-picked savings on our most-loved products.",
  count: 4,
  sourceLimit: 100,
  hero: { image: "/images/banners/offer-special-prices.jpg", alt: "Special prices on juices, coffee and skincare", href: "/shop" },
};

export const PROMO_BANNERS: HomeBanner[] = [
  { image: "/images/banners/promo-juices.jpg", alt: "Juices and energy drinks", href: "/shop" },
  { image: "/images/banners/promo-coffee-snacks.jpg", alt: "Coffee and snacks", href: "/shop" },
  { image: "/images/banners/promo-skincare-spreads.jpg", alt: "Skincare and spreads", href: "/shop" },
];

export const CATEGORY_SECTION = { title: "Shop by category", moreLabel: "All categories", moreHref: "/shop" };

export const BRAND_SECTION = { title: "Shop by brand", moreLabel: "All brands", moreHref: "/shop" };
