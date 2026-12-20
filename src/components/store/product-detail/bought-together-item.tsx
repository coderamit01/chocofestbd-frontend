import Image from "next/image";
import Link from "next/link";
import { cn } from "cn";
import { productHref } from "@/lib/store-product";
import { formatTaka } from "@/lib/utils";
import type { ProductSummary } from "@/types/store-product";

type BoughtTogetherItemProps = {
  product: ProductSummary;
  subtitle: string | null;
  checked: boolean;
  locked: boolean;
  first: boolean;
  onToggle: () => void;
};

export function BoughtTogetherItem({ product, subtitle, checked, locked, first, onToggle }: BoughtTogetherItemProps) {
  return (
    <label
      className={cn(
        "relative flex min-w-0 flex-1 cursor-pointer flex-col gap-1.5 rounded-2xl border bg-white p-3 transition-[border-color,opacity] duration-150",
        checked ? "border-brand" : "border-[#ece4de] opacity-55",
        !first &&
          "before:pointer-events-none before:absolute before:top-[38%] before:-left-[21px] before:w-3.5 before:text-center before:font-sans before:text-[22px] before:leading-none before:font-normal before:text-[#b7aaa2] before:opacity-100 before:content-['+']",
        "max-[900px]:flex-row max-[900px]:items-center max-[900px]:gap-3 max-[900px]:py-2.5 max-[900px]:pr-3 max-[900px]:pl-11 max-[900px]:before:hidden",
      )}
    >
      <input
        type="checkbox"
        checked={checked}
        disabled={locked}
        onChange={onToggle}
        aria-label={`${locked ? "This item" : "Include"}: ${product.name}, ${formatTaka(product.price)}`}
        className="absolute top-3 left-3 z-1 m-0 size-[18px] cursor-pointer accent-brand focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-brand/35 disabled:cursor-default max-[900px]:top-1/2 max-[900px]:left-3.5 max-[900px]:-mt-[9px]"
      />
      <span className="relative block aspect-square w-full overflow-hidden rounded-xl bg-[#f6f1ec] max-[900px]:w-[58px] max-[900px]:flex-none">
        <Image src={product.image} alt="" fill sizes="(max-width: 900px) 58px, 200px" className="object-contain p-[8%]" />
      </span>
      <span className="flex min-w-0 flex-1 flex-col gap-1.5">
        {locked && <span className="font-sans text-[11.5px] leading-none font-medium text-[#8a7a72]">This item</span>}
        <Link
          href={productHref(product)}
          className="mb-auto line-clamp-2 min-h-9 font-sans text-[13.5px] leading-[1.35] font-medium text-[#221510] no-underline hover:text-brand-text max-[900px]:min-h-0"
        >
          {product.name}
        </Link>
        {subtitle && <span className="font-sans text-xs leading-[1.2] text-[#8a7a72]">{subtitle}</span>}
        <span className="mt-auto flex items-baseline gap-1.5">
          <b className="font-sans text-[15px] leading-none font-semibold text-[#221510]">{formatTaka(product.price)}</b>
          {product.oldPrice && <s className="font-sans text-xs leading-none text-[#a89c95]">{formatTaka(product.oldPrice)}</s>}
        </span>
      </span>
    </label>
  );
}
