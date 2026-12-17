import Image from "next/image";
import Link from "next/link";
import { brandHref } from "@/config/store-listing";
import type { StoreBrand } from "@/types/store-catalog";

export function BrandCard({ brand }: { brand: StoreBrand }) {
  return (
    <Link
      href={brandHref(brand.slug)}
      className="group flex h-full flex-col items-center gap-3 rounded-xl border border-[#f0ebe6] bg-white px-4 py-5 text-center text-ink no-underline transition-[box-shadow,translate] duration-250 hover:-translate-y-0.5 hover:shadow-[0_18px_34px_-24px_rgba(61,17,4,0.45)]"
    >
      <span className="flex h-16 w-full items-center justify-center">
        {brand.logo ? (
          <Image src={brand.logo} alt={`${brand.name} logo`} width={160} height={64} className="max-h-14 w-auto object-contain" />
        ) : (
          <span aria-hidden="true" className="font-heading text-[22px] font-extrabold text-choco">
            {brand.name}
          </span>
        )}
      </span>
      <span className="flex flex-col gap-1">
        <b className="font-sans text-[15px] font-semibold group-hover:text-brand-text">{brand.name}</b>
        <small className="font-sans text-[12.5px] text-[#8a7f79]">
          {brand.productCount} {brand.productCount === 1 ? "product" : "products"}
        </small>
      </span>
    </Link>
  );
}
