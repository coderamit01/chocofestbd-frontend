import { ProductRail } from "@/components/store/home/product-rail";
import { KITKAT_RAIL, LINDT_RAIL, NEW_ARRIVALS_RAIL, RECOMMENDED_RAIL } from "@/config/store-home-rails";
import { getRailProducts } from "@/lib/store-home-rails";
import type { HomeRail } from "@/types/store-home-rail";

async function HomeProductRail({ rail }: { rail: HomeRail }) {
  const products = await getRailProducts(rail);
  return products.length ? <ProductRail rail={rail} products={products} /> : null;
}

export function NewArrivalsRail() {
  return <HomeProductRail rail={NEW_ARRIVALS_RAIL} />;
}

export function LindtRail() {
  return <HomeProductRail rail={LINDT_RAIL} />;
}

export function KitkatRail() {
  return <HomeProductRail rail={KITKAT_RAIL} />;
}

export function RecommendedRail() {
  return <HomeProductRail rail={RECOMMENDED_RAIL} />;
}
