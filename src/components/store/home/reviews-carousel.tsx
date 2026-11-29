import { HomeSection } from "@/components/store/home/home-section";
import { ReviewsSlider } from "@/components/store/home/reviews-slider";
import { REVIEW_AUTOPLAY_MS, REVIEWS_HEADING } from "@/config/store-home-rails";
import { getHomeReviews } from "@/lib/store-home-reviews";

export async function ReviewsCarousel() {
  const { reviews, rating } = await getHomeReviews();

  if (!reviews.length) return null;

  return (
    <HomeSection aria-label={REVIEWS_HEADING.title}>
      <ReviewsSlider
        {...REVIEWS_HEADING}
        rating={`${rating.toFixed(1)} average`}
        reviews={reviews}
        interval={REVIEW_AUTOPLAY_MS}
      />
    </HomeSection>
  );
}
