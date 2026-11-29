import Link from "next/link";
import { hasBengali } from "@/lib/bengali";
import { brandHref, categoryHref } from "@/lib/store-product-detail";
import { toStoreContact } from "@/lib/store-settings";
import { cn } from "@/lib/utils";
import { getStoreSettings } from "@/services/store-setting.service";
import type { ProductDetail } from "@/types/store-product";
import { AddedToCartNotice } from "./added-to-cart-notice";
import { ProductBuyRow } from "./product-buy-row";
import { ProductMeta } from "./product-meta";
import { ProductPriceBlock } from "./product-price-block";
import { ProductQuantity } from "./product-quantity";
import { ProductTrust } from "./product-trust";
import { WhatsappOrderRow } from "./whatsapp-order-row";

function ProductKicker({ product }: { product: ProductDetail }) {
  const { brand, category } = product;
  const target = brand ? { name: brand.name, href: brandHref(brand) } : category && { name: category.name, href: categoryHref(category) };
  if (!target) return null;

  return (
    <Link
      href={target.href}
      className="self-start font-sans text-[13px] leading-none font-semibold tracking-[0.06em] text-brand-text uppercase no-underline hover:text-brand-text max-[900px]:pt-2.5"
    >
      {target.name}
    </Link>
  );
}

export async function ProductInfo({ product }: { product: ProductDetail }) {
  const { general, storefront } = await getStoreSettings();
  const { whatsapp, storeName } = toStoreContact(general);

  return (
    <div className="flex min-w-0 flex-col gap-4 rounded-[24px] border border-[#f0ebe6] bg-white px-[30px] py-7 max-[900px]:-mx-3.5 max-[900px]:gap-3 max-[900px]:rounded-[0_0_26px_26px] max-[900px]:border-0 max-[900px]:px-4 max-[900px]:py-[22px]">
      <ProductKicker product={product} />
      <div className="flex items-start justify-between gap-3 max-[900px]:items-center">
        <h1 className="m-0 min-w-0 flex-1 font-heading text-[34px] leading-[1.12] font-bold tracking-[-0.02em] text-ink max-[900px]:text-[21px] max-[900px]:leading-[1.2]">
          {product.name}
        </h1>
        <ProductQuantity compact />
      </div>
      <ProductPriceBlock product={product} />
      {product.shortDescription && (
        <p className={cn("m-0 font-sans text-[14px] leading-[1.6] whitespace-pre-line text-ink-2", hasBengali(product.shortDescription) && "font-bengali")}>
          {product.shortDescription}
        </p>
      )}
      <ProductBuyRow />
      {whatsapp && <WhatsappOrderRow sku={product.sku} number={whatsapp.number} storeName={storeName} />}
      <AddedToCartNotice />
      <ProductMeta product={product} />
      {storefront.productTrustItems.length > 0 && <ProductTrust items={storefront.productTrustItems} />}
    </div>
  );
}
