import Image from "next/image";
import Link from "next/link";
import { AddToCartButton } from "@/components/store/product/add-to-cart-button";
import { BuyNowLink } from "@/components/store/product/buy-now-link";
import { Icon } from "@/components/shared/icon";
import { discountPercent, productHref } from "@/lib/store-product";
import { formatTaka } from "@/lib/utils";
import type { ProductSummary } from "@/types/store-product";

export function OfferCard({ product }: { product: ProductSummary }) {
  const href = productHref(product);

  return (
    <article className="group relative flex min-w-0 items-center gap-3 overflow-hidden rounded-xl border border-[#f0ebe6] bg-white p-3 transition-[box-shadow,translate] duration-250 ease-[ease] hover:-translate-y-0.5 hover:shadow-[0_18px_34px_-24px_rgba(61,17,4,.45)]">
      <Link href={href} prefetch={false} className="block size-[120px] flex-[0_0_120px] max-[900px]:size-24 max-[900px]:flex-[0_0_96px]">
        <Image
          src={product.image}
          alt={product.name}
          width={120}
          height={120}
          className="block h-full w-full object-contain transition-transform duration-400 ease-[ease] group-hover:scale-106"
        />
        {/* Only discounted products get the badge: the collection can hold full-price ones too */}
        {product.oldPrice ? (
          <span className="absolute top-0 left-0 z-1 rounded-[16px_0_10px_0] bg-[#e8322b] px-2.5 py-1.5 font-sans text-[11.5px] leading-none font-semibold text-white">
            -{discountPercent(product)}%
          </span>
        ) : null}
      </Link>
      <div className="flex min-w-0 flex-1 flex-col gap-1.5">
        <Link
          href={href}
          prefetch={false}
          className="line-clamp-2 font-sans text-[14.5px] leading-[1.3] font-medium text-ink no-underline hover:text-brand max-[900px]:text-sm"
        >
          {product.name}
        </Link>
        <div className="flex items-baseline gap-2">
          <b className="font-sans text-base leading-none font-semibold text-brand">{formatTaka(product.price)}</b>
          {product.oldPrice ? (
            <s className="text-[13px] leading-normal text-[#8a7f79]">{formatTaka(product.oldPrice)}</s>
          ) : null}
        </div>
        <div className="mt-1 flex items-center justify-start gap-1.5">
          <BuyNowLink product={product} className="h-[34px] px-3 text-[12.5px]" />
          {/* Icon only; the label stays for screen readers. Turns green once the product is in the cart. */}
          <AddToCartButton
            product={product}
            icon={<Icon name="cart" size={17} strokeWidth={1.8} />}
            className="h-[34px] w-[34px] px-0"
            labelClassName="sr-only"
          />
        </div>
      </div>
    </article>
  );
}
