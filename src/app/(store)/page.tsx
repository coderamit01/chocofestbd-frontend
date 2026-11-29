import { TrustBand } from "@/components/store/footer/trust-band";
import { BestSelling } from "@/components/store/home/best-selling";
import { BrandGrid } from "@/components/store/home/brand-grid";
import { CategoryCarousel } from "@/components/store/home/category-carousel";
import { HeroBanner } from "@/components/store/home/hero-banner";
import { CategoryRails, NewArrivalsRail, RecommendedRail } from "@/components/store/home/home-product-rails";
import { OfferForYou } from "@/components/store/home/offer-for-you";
import { PromoBanners } from "@/components/store/home/promo-banners";
import { ReviewsCarousel } from "@/components/store/home/reviews-carousel";
import { getStoreSettings } from "@/services/store-setting.service";

export default async function HomePage() {
  const { storefront } = await getStoreSettings();
  const [firstRail, ...otherRails] = storefront.homeRails;

  return (
    <>
      <div className="pb-10">
        <HeroBanner />
        <CategoryCarousel />
        <BestSelling />
        <OfferForYou />
        <NewArrivalsRail />
        {firstRail && <CategoryRails rails={[firstRail]} />}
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
