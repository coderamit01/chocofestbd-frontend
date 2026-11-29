import { HeroCarousel } from "@/components/store/home/hero-carousel";
import { HeroSideTiles } from "@/components/store/home/hero-side-tiles";
import { HomeSection } from "@/components/store/home/home-section";
import { HERO_AUTOPLAY_MS } from "@/config/store-home";
import { getHeroBanners } from "@/lib/store-hero";

export async function HeroBanner() {
  const { slides, tiles } = await getHeroBanners();

  if (!slides.length && !tiles.length) return null;

  return (
    <HomeSection
      aria-label="Offers"
      className="mt-5 grid grid-cols-[minmax(0,1.62fr)_minmax(0,1fr)] gap-4 max-[1180px]:grid-cols-1 max-[900px]:mt-3 max-[900px]:gap-2.5"
    >
      {slides.length > 0 && <HeroCarousel slides={slides} interval={HERO_AUTOPLAY_MS} />}
      {tiles.length > 0 && <HeroSideTiles tiles={tiles} />}
    </HomeSection>
  );
}
