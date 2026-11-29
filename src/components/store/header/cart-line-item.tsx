import Link from "next/link";
import { Icon } from "@/components/shared/icon";
import { maxCartQuantity } from "@/lib/store-cart";
import { productHref } from "@/lib/store-product";
import { formatTaka } from "@/lib/utils";
import type { CartLine } from "@/types/store-cart";
import { ProductThumb } from "./product-thumb";
import { QuantityStepper } from "@/components/store/ui/quantity-stepper";

type CartLineItemProps = {
  line: CartLine;
  onNavigate: () => void;
  onQuantityChange: (quantity: number) => void;
  onRemove: () => void;
};

export function CartLineItem({ line, onNavigate, onQuantityChange, onRemove }: CartLineItemProps) {
  const { product, quantity, issue } = line;
  return (
    <div className="flex items-start gap-3 border-b border-dashed border-[#ebe3dd] py-3.5">
      <Link href={productHref(product)} onClick={onNavigate} className="flex-none">
        <ProductThumb src={product.image} alt={product.name} className="size-16" />
      </Link>
      <span className="flex min-w-0 flex-1 flex-col gap-1">
        <Link
          href={productHref(product)}
          onClick={onNavigate}
          className="line-clamp-2 text-sm font-medium text-ink hover:text-brand"
        >
          {product.name}
        </Link>
        <span className="text-xs text-ink-3">
          {formatTaka(product.price)} each
          {product.oldPrice ? <s className="ml-1.5">{formatTaka(product.oldPrice)}</s> : null}
        </span>
        {issue && <span className="text-xs font-medium text-danger">{issue}</span>}
        <span className="flex items-center justify-between gap-2">
          <QuantityStepper
            size="xs"
            min={0}
            max={maxCartQuantity(product)}
            value={quantity}
            onChange={onQuantityChange}
          />
          <b className="font-heading text-[15px] leading-none font-bold text-ink">
            {formatTaka(quantity * product.price)}
          </b>
        </span>
      </span>
      <button
        type="button"
        aria-label={`Remove ${product.name}`}
        onClick={onRemove}
        className="flex size-8 flex-none items-center justify-center rounded-sm text-store-remove hover:bg-store-remove-soft hover:text-danger"
      >
        <Icon name="trash" size={16} strokeWidth={1.8} />
      </button>
    </div>
  );
}
