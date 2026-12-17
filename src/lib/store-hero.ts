import {
  BANNER_ALT_FALLBACK,
  BANNER_ALT_MIN,
  HERO_BANNER_CATEGORIES,
  HERO_FALLBACK_HREF,
  HOME_BANNER_CATEGORIES,
  PROMO_BANNER_LIMIT,
  type HeroBannerItem,
  type HeroTile,
} from "@/config/store-home";
import { getStoreBanners } from "@/services/store-banner.service";
import type { PublicBanner } from "@/types/banner";

const PLACEHOLDER_TITLE = /^(left|right|top|bottom|hero|banner|slider?|image)$|\d\s*$/i;

const bannerAlt = (title: string) => {
  const text = title.trim();
  return text.length < BANNER_ALT_MIN || PLACEHOLDER_TITLE.test(text) ? BANNER_ALT_FALLBACK : text;
};

const toHeroItem = (banner: PublicBanner): HeroBannerItem => ({
  id: banner.id,
  image: banner.image,
  alt: bannerAlt(banner.title),
  href: banner.link || HERO_FALLBACK_HREF,
});

export async function getHeroBanners() {
  const [slides, [top], [left], [right]] = await Promise.all([
    getStoreBanners(HERO_BANNER_CATEGORIES.slider),
    getStoreBanners(HERO_BANNER_CATEGORIES.top),
    getStoreBanners(HERO_BANNER_CATEGORIES.left),
    getStoreBanners(HERO_BANNER_CATEGORIES.right),
  ]);

  const tiles: HeroTile[] = [
    top && { ...toHeroItem(top), wide: true },
    left && toHeroItem(left),
    right && toHeroItem(right),
  ].filter((tile): tile is HeroTile => Boolean(tile));

  return { slides: slides.map(toHeroItem), tiles };
}

export async function getPromoBanners() {
  const banners = await getStoreBanners(HOME_BANNER_CATEGORIES.promo);
  return banners.slice(0, PROMO_BANNER_LIMIT).map(toHeroItem);
}

export async function getOfferBanner() {
  const [banner] = await getStoreBanners(HOME_BANNER_CATEGORIES.offer);
  return banner ? toHeroItem(banner) : null;
}
