import { markdownToHtml } from "@/lib/markdown";
import type { ProductDetail } from "@/types/store-product";
import { ProductDetailCard, ProductDetailCardTitle } from "./product-detail-card";

const PROSE =
  "mb-4 text-sm leading-[1.7] text-[#3f3531] [&_a]:text-brand-text [&_h2]:mt-4 [&_h2]:mb-2 [&_h2]:font-heading [&_h2]:text-lg [&_h2]:text-ink [&_h3]:mt-3 [&_h3]:mb-1.5 [&_h3]:font-heading [&_h3]:text-base [&_h3]:text-ink [&_li]:text-[13.5px] [&_li]:text-ink [&_p]:m-0 [&_p]:mb-3 [&_strong]:text-ink [&_ul]:m-0 [&_ul]:mb-3 [&_ul]:grid [&_ul]:list-disc [&_ul]:gap-1.5 [&_ul]:pl-5 [&_ul]:marker:text-[#1f8a4c]";

export function ProductDetailsSection({ product }: { product: ProductDetail }) {
  const { specs, description, shortDescription } = product;
  const body = description || (specs.length ? null : shortDescription);

  return (
    <ProductDetailCard id="details">
      <ProductDetailCardTitle>Product details</ProductDetailCardTitle>
      {body && <div className={PROSE} dangerouslySetInnerHTML={{ __html: markdownToHtml(body) }} />}
      {specs.length > 0 && (
        <dl className="m-0 grid grid-cols-2 border-t border-[#f0ebe6] max-[900px]:grid-cols-1">
          {specs.map((spec) => (
            <div key={`${spec.label}:${spec.value}`} className="flex flex-col gap-[3px] border-b border-[#f0ebe6] py-[11px]">
              <dt className="text-xs text-[#8a7f79]">{spec.label}</dt>
              <dd className="m-0 text-[13.5px] font-medium text-ink">{spec.value}</dd>
            </div>
          ))}
        </dl>
      )}
      {!body && !specs.length && (
        <p className="m-0 text-sm text-[#8a7f79]">No additional details for this product yet.</p>
      )}
    </ProductDetailCard>
  );
}
