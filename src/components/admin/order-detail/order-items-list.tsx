import { MonoThumb } from "@/components/shared/mono-thumb";
import { money } from "@/lib/order-display";
import { cn, formatTaka } from "@/lib/utils";
import type { OrderItem } from "@/types/order";

const ROW =
  "grid grid-cols-[56px_minmax(0,1fr)_110px_90px_100px] gap-4 max-[700px]:grid-cols-[56px_minmax(0,1fr)_auto] max-[700px]:gap-x-3 max-[700px]:gap-y-1";

function ItemRow({ item }: { item: OrderItem }) {
  const discount = money(item.discountAmount);

  return (
    <div className={cn(ROW, "items-center border-b border-dashed border-[#efe6df] py-3.5 last:border-b-0")}>
      <MonoThumb
        item={{ id: item.productId ?? item.productName, name: item.productName, image: item.productImage }}
        className="size-14 rounded-[12px] text-[15px] leading-none max-[700px]:row-span-2"
      />
      <span className="flex min-w-0 flex-col gap-0.5">
        <span className="font-medium text-ink">{item.productName}</span>
        <span className="text-xs text-ink-3">{[item.categoryName, `SKU ${item.productSku}`].filter(Boolean).join(" · ")}</span>
      </span>
      <span className="text-right tabular-nums max-[700px]:col-start-2 max-[700px]:row-start-2 max-[700px]:text-left">
        {formatTaka(item.unitPrice)} × {item.quantity}
      </span>
      <span
        className={cn(
          "text-right text-[12.5px] text-ink-3 tabular-nums max-[700px]:col-start-3 max-[700px]:row-start-2",
          !discount && "max-[700px]:hidden"
        )}
      >
        {discount ? `−${formatTaka(discount)}` : "—"}
      </span>
      <span className="text-right font-semibold tabular-nums max-[700px]:col-start-3 max-[700px]:row-start-1">{formatTaka(item.lineTotal)}</span>
    </div>
  );
}

export function OrderItemsList({ items }: { items: OrderItem[] }) {
  return (
    <>
      <div className={cn(ROW, "border-b border-line py-2.5 text-[12.5px] text-[#8a7f79] max-[700px]:hidden")}>
        <span />
        <span>Product</span>
        <span className="text-right">Price × Qty</span>
        <span className="text-right">Discount</span>
        <span className="text-right">Total</span>
      </div>
      <div>
        {items.map((item) => (
          <ItemRow key={item.id} item={item} />
        ))}
      </div>
    </>
  );
}
