import type { NewOrder } from "@/hooks/use-new-order";
import { formStyles } from "@/lib/form-styles";
import { plural } from "@/lib/order-display";
import { OrderSection } from "./order-section";
import { ProductLines } from "./product-lines";
import { ProductSearch } from "./product-search";

export function OrderProductsSection({ order }: { order: NewOrder }) {
  const { lines, totals, errors, setQuantity } = order;

  return (
    <OrderSection
      title="Products"
      className="gap-4.5"
      action={
        lines.length > 0 && (
          <span className="text-[12.5px] text-ink-3">
            {plural(lines.length, "product")} · {plural(totals.units, "unit")}
          </span>
        )
      }
    >
      <div className="flex flex-col gap-2">
        <ProductSearch order={order} />
        {errors.items && <span className={formStyles.error}>Add at least one product.</span>}
        <ProductLines lines={lines} setQuantity={setQuantity} />
      </div>
    </OrderSection>
  );
}
