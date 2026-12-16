import { Icon } from "@/components/shared/icon";
import { MonoThumb } from "@/components/shared/mono-thumb";
import { Button } from "@/components/ui/button";
import { maxQuantity } from "@/lib/new-order";
import { money } from "@/lib/order-display";
import { cn, formatTaka } from "@/lib/utils";
import type { NewOrderLine } from "@/types/new-order";

const ROW =
  "grid grid-cols-[52px_minmax(0,1fr)_96px_120px_96px_36px] items-center gap-3.5 @max-[600px]:grid-cols-[52px_minmax(0,1fr)_auto] @max-[600px]:gap-x-3 @max-[600px]:gap-y-2.5";

const STEP_BUTTON =
  "h-full w-[34px] cursor-pointer bg-white text-base leading-none font-semibold text-ink-2 outline-none hover:bg-surface-2 focus-visible:bg-surface-2 disabled:cursor-not-allowed disabled:text-[#d2c7c0]";

type SetQuantity = (productId: string, quantity: number) => void;

function ProductLine({ line: { product, quantity }, setQuantity }: { line: NewOrderLine; setQuantity: SetQuantity }) {
  return (
    <li className={cn(ROW, "border-b border-dashed border-[#efe6df] py-3 last:border-b-0")}>
      <MonoThumb item={product} className="size-13 bg-surface-3 text-sm" />
      <span className="flex min-w-0 flex-col gap-0.5">
        <span className="font-medium text-ink">{product.name}</span>
        <span className="text-xs text-ink-3">
          SKU {product.sku}
          {product.stock !== null && ` · ${Math.max(0, product.stock - quantity)} left in stock`}
        </span>
      </span>
      <span className="text-right tabular-nums @max-[600px]:hidden">{formatTaka(product.price)}</span>
      <span className="text-center @max-[600px]:col-start-2 @max-[600px]:row-start-2 @max-[600px]:text-left">
        <span className="inline-flex h-9 items-center overflow-hidden rounded-[10px] border border-[#eadfd7]">
          <button type="button" aria-label={`One less ${product.name}`} onClick={() => setQuantity(product.id, quantity - 1)} className={STEP_BUTTON}>
            −
          </button>
          <span aria-live="polite" className="min-w-9 text-center text-sm leading-none font-semibold tabular-nums">
            {quantity}
          </span>
          <button
            type="button"
            aria-label={`One more ${product.name}`}
            disabled={quantity >= maxQuantity(product)}
            onClick={() => setQuantity(product.id, quantity + 1)}
            className={STEP_BUTTON}
          >
            +
          </button>
        </span>
      </span>
      <span className="text-right font-semibold tabular-nums @max-[600px]:col-start-3 @max-[600px]:row-start-2">{formatTaka(money(product.price) * quantity)}</span>
      <Button
        variant="ghost"
        size="icon-sm"
        aria-label={`Remove ${product.name}`}
        onClick={() => setQuantity(product.id, 0)}
        className="@max-[600px]:col-start-3 @max-[600px]:row-start-1 @max-[600px]:justify-self-end"
      >
        <Icon name="trash" strokeWidth={1.8} className="size-4" />
      </Button>
    </li>
  );
}

export function ProductLines({ lines, setQuantity }: { lines: NewOrderLine[]; setQuantity: SetQuantity }) {
  if (!lines.length) {
    return (
      <div className="flex flex-col items-center gap-1.5 rounded-[14px] bg-surface-2 p-7 text-center">
        <span className="flex size-11 items-center justify-center rounded-full bg-brand-50 text-brand">
          <Icon name="cart" size={20} strokeWidth={1.8} />
        </span>
        <b className="font-semibold text-ink">No products yet</b>
        <span className="text-[12.5px] text-ink-3">Search above to add the first product.</span>
      </div>
    );
  }

  return (
    <div className="@container">
      <div aria-hidden="true" className={cn(ROW, "border-b border-line pb-2 text-xs text-ink-3 @max-[600px]:hidden")}>
        <span />
        <span>Product</span>
        <span className="text-right">Price</span>
        <span className="text-center">Qty</span>
        <span className="text-right">Total</span>
        <span />
      </div>
      <ul className="m-0 list-none p-0">
        {lines.map((line) => (
          <ProductLine key={line.product.id} line={line} setQuantity={setQuantity} />
        ))}
      </ul>
    </div>
  );
}
