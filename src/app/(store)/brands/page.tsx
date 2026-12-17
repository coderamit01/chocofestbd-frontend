import { BrandDirectory } from "@/components/store/brands/brand-directory";
import { Breadcrumbs } from "@/components/store/ui/breadcrumbs";
import { PageContainer } from "@/components/store/ui/page-container";
import { PageHero } from "@/components/store/ui/page-hero";
import { BRANDS_PAGE } from "@/config/store-listing";
import { staticPageMetadata } from "@/lib/seo";

export const generateMetadata = () => staticPageMetadata("brands");

export default function BrandsPage() {
  return (
    <PageContainer page>
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: BRANDS_PAGE.crumb }]} />
      <PageHero title={BRANDS_PAGE.title} description={BRANDS_PAGE.description} />
      <BrandDirectory />
    </PageContainer>
  );
}
