import { BrandTile } from "@/components/store/home/brand-tile";
import { HomeSection } from "@/components/store/home/home-section";
import { SectionHeading } from "@/components/store/home/section-heading";
import { SectionMoreLink } from "@/components/store/home/section-more-link";
import { BRAND_GRID_LIMIT, BRAND_SECTION, BRAND_TEXT_COLORS, type HomeBrand } from "@/config/store-home";
import { brandHref } from "@/config/store-listing";
import { pickByHash } from "@/lib/utils";
import { getStoreBrands } from "@/services/store-brand.service";

export async function BrandGrid() {
  const brands: HomeBrand[] = (await getStoreBrands())
    .filter((brand) => brand.productCount > 0)
    .sort((a, b) => b.productCount - a.productCount)
    .slice(0, BRAND_GRID_LIMIT)
    .map((brand) => ({
      name: brand.name,
      href: brandHref(brand.slug),
      logo: brand.logo,
      color: pickByHash(brand.slug, BRAND_TEXT_COLORS),
    }));

  if (!brands.length) return null;

  return (
    <HomeSection>
      <SectionHeading
        title={BRAND_SECTION.title}
        actions={<SectionMoreLink href={BRAND_SECTION.moreHref} label={BRAND_SECTION.moreLabel} />}
      />
      <div className="grid grid-cols-8 gap-[18px] max-[1180px]:grid-cols-4 max-[900px]:gap-2">
        {brands.map((brand) => (
          <BrandTile key={brand.href} brand={brand} />
        ))}
      </div>
    </HomeSection>
  );
}
