import { BrandCard } from "@/components/store/brands/brand-card";
import { getStoreBrands } from "@/services/store-brand.service";

export async function BrandDirectory() {
  const brands = (await getStoreBrands()).filter((brand) => brand.productCount > 0);

  return (
    <ul className="m-0 grid list-none grid-cols-5 gap-[18px] p-0 max-[1180px]:grid-cols-4 max-[900px]:grid-cols-2 max-[900px]:gap-2.5">
      {brands.map((brand) => (
        <li key={brand.id}>
          <BrandCard brand={brand} />
        </li>
      ))}
    </ul>
  );
}
