import { CategoryRail } from "@/components/store/home/category-rail";
import { HomeSection } from "@/components/store/home/home-section";
import { SectionHeading } from "@/components/store/home/section-heading";
import { SectionMoreLink } from "@/components/store/home/section-more-link";
import { CATEGORY_SECTION } from "@/config/store-home";
import { getHomeCategories } from "@/lib/store-home-categories";

export async function CategoryCarousel() {
  const categories = await getHomeCategories();

  if (!categories.length) return null;

  return (
    <HomeSection>
      <SectionHeading
        title={CATEGORY_SECTION.title}
        actions={<SectionMoreLink href={CATEGORY_SECTION.moreHref} label={CATEGORY_SECTION.moreLabel} />}
      />
      <CategoryRail categories={categories} />
    </HomeSection>
  );
}
