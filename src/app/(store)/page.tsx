import { JsonLd } from "@/components/seo/json-ld";
import { TrustBand } from "@/components/store/footer/trust-band";
import { BestSelling } from "@/components/store/home/best-selling";
import { BrandGrid } from "@/components/store/home/brand-grid";
import { CategoryCarousel } from "@/components/store/home/category-carousel";
import { HeroBanner } from "@/components/store/home/hero-banner";
import { HomeIntro } from "@/components/store/home/home-intro";
import { CategoryRails, NewArrivalsRail, RecommendedRail } from "@/components/store/home/home-product-rails";
import { OfferForYou } from "@/components/store/home/offer-for-you";
import { PromoBanners } from "@/components/store/home/promo-banners";
import { ReviewsCarousel } from "@/components/store/home/reviews-carousel";
import { HOME_RAILS_BEFORE_BRANDS } from "@/config/store-home-rails";
import { homeMetadata } from "@/lib/store-metadata";
import { storeData } from "@/lib/structured-data";
import { getStoreSettings } from "@/services/store-setting.service";

export const generateMetadata = async () => homeMetadata(await getStoreSettings());

export default async function HomePage() {
  const settings = await getStoreSettings();
  const { storefront } = settings;
  const topRails = storefront.homeRails.slice(0, HOME_RAILS_BEFORE_BRANDS);
  const otherRails = storefront.homeRails.slice(HOME_RAILS_BEFORE_BRANDS);

  return (
    <>
      <JsonLd data={storeData(settings)} />
      <div className="pb-10">
        <HeroBanner />
        <HomeIntro />
        <CategoryCarousel />
        <BestSelling />
        <OfferForYou />
        <NewArrivalsRail />
        <CategoryRails rails={topRails} />
        <BrandGrid />
        <CategoryRails rails={otherRails} />
        <PromoBanners />
        <RecommendedRail />
        <ReviewsCarousel />
      </div>
      {storefront.trustItems.length > 0 && <TrustBand items={storefront.trustItems} />}
    </>
  );
}
