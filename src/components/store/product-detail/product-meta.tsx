import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "cn";
import { brandHref, categoryHref, productShareUrl, productStockState } from "@/lib/store-product-detail";
import type { ProductDetail } from "@/types/store-product";
import { ProductActionToggles } from "./product-action-toggles";
import { ShareButtons } from "./share-buttons";

const LINK = "text-brand-text no-underline hover:text-brand-text hover:underline";

const STOCK_TONES = {
  ok: "text-[#1f8a4c]",
  low: "text-brand-text",
  out: "text-[#b42318]",
};

function MetaItem({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="m-0 flex items-baseline gap-2 p-0 font-sans text-[13.5px] leading-[1.3]">
      <dt className="text-[#8a7f79]">{label}</dt>
      <dd className="m-0 font-semibold text-ink">{children}</dd>
    </div>
  );
}

export function ProductMeta({ product }: { product: ProductDetail }) {
  const { brand, category, sku, tags } = product;
  const stock = productStockState(product);

  return (
    <div className="flex w-full flex-col items-stretch gap-3.5 border-t border-[#f0ebe6] pt-4 pb-0.5 text-[13.5px] text-ink-2">
      <dl className="m-0 flex w-full flex-wrap justify-start gap-x-7 gap-y-2 p-0 text-left">
        <MetaItem label="Availability">
          <span className={cn(STOCK_TONES[stock.tone])}>{stock.label}</span>
        </MetaItem>
        {brand && (
          <MetaItem label="Brand">
            <Link href={brandHref(brand)} className={LINK}>
              {brand.name}
            </Link>
          </MetaItem>
        )}
        {category && (
          <MetaItem label="Category">
            <Link href={categoryHref(category)} className={LINK}>
              {category.name}
            </Link>
          </MetaItem>
        )}
        {sku && <MetaItem label="SKU">{sku}</MetaItem>}
        {tags.length > 0 && <MetaItem label="Tags">{tags.map((tag) => tag.name).join(", ")}</MetaItem>}
      </dl>
      <div className="flex w-full flex-wrap items-center justify-between gap-3">
        <ShareButtons url={productShareUrl(product)} title={product.name} />
        <ProductActionToggles />
      </div>
    </div>
  );
}
