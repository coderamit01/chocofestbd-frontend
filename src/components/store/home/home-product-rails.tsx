import { ProductRail } from "@/components/store/home/product-rail";
import { HOME_RAIL_LIMIT, NEW_ARRIVALS_RAIL, RECOMMENDED_RAIL } from "@/config/store-home-rails";
import { categoryHref } from "@/config/store-categories";
import { getRailProducts } from "@/lib/store-home-rails";
import type { StorefrontHomeRail } from "@/types/setting";
import type { HomeRail } from "@/types/store-home-rail";

async function HomeProductRail({ rail }: { rail: HomeRail }) {
  const products = await getRailProducts(rail);
  return products.length ? <ProductRail rail={rail} products={products} /> : null;
}

const toCategoryRail = ({ title, category, moreLabel }: StorefrontHomeRail): HomeRail => ({
  id: `rail-${category}`,
  title,
  more: { href: categoryHref(category), label: moreLabel || "View all" },
  prevLabel: `Previous ${title} products`,
  nextLabel: `Next ${title} products`,
  query: { category, limit: HOME_RAIL_LIMIT },
});

export function NewArrivalsRail() {
  return <HomeProductRail rail={NEW_ARRIVALS_RAIL} />;
}

export function CategoryRails({ rails }: { rails: StorefrontHomeRail[] }) {
  return rails.map((rail) => <HomeProductRail key={rail.category} rail={toCategoryRail(rail)} />);
}

export function RecommendedRail() {
  return <HomeProductRail rail={RECOMMENDED_RAIL} />;
}
