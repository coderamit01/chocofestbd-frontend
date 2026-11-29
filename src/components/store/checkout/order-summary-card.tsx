import { ProductThumb } from "@/components/store/ui/product-thumb";
import { StoreCard } from "@/components/store/ui/store-card";
import { PRODUCT_IMAGE_FALLBACK } from "@/config/store-catalog";
import { cn } from "cn";
import { freeOr } from "@/lib/store-checkout";
import { formatTaka } from "@/lib/utils";
import type { StoreOrder } from "@/types/store-checkout";

const rowClass = "flex justify-between gap-3 text-sm";

export function OrderSummaryCard({ order }: { order: StoreOrder }) {
  const discount = Number(order.discountAmount);
  const count = order.items.length;

  return (
    <StoreCard as="section">
      <div className="mb-4 flex items-center justify-between gap-2.5">
        <h2 className="m-0 font-heading text-[19px] leading-[1.2] font-semibold text-ink">Order summary</h2>
        <span className="text-[13px] text-[#8a7a72]">
          {count} {count === 1 ? "item" : "items"}
        </span>
      </div>

      <ul className="m-0 flex list-none flex-col p-0">
        {order.items.map((item) => (
          <li
            key={item.id}
            className="flex items-center gap-3.5 border-b border-dashed border-[#e7ddd5] py-3 first:pt-0"
          >
            <span className="relative flex-none">
              <ProductThumb
                src={item.productImage ?? PRODUCT_IMAGE_FALLBACK}
                alt={item.productName}
                className="size-[60px] rounded-[14px] bg-[#f8f3ef]"
              />
              <b className="absolute -top-1.5 -right-1.5 h-[22px] min-w-[22px] rounded-full bg-choco px-1.5 text-center font-sans text-[11.5px] leading-[22px] font-semibold text-white">
                {item.quantity}
              </b>
            </span>
            <span className="flex min-w-0 flex-1 flex-col gap-[3px]">
              <b className="line-clamp-2 font-sans text-[14.5px] leading-[1.3] font-medium text-ink">{item.productName}</b>
              <small className="text-[12.5px] text-[#8a7a72]">
                {formatTaka(Number(item.unitPrice))} × {item.quantity}
              </small>
            </span>
            <b className="font-sans text-[14.5px] leading-none font-semibold whitespace-nowrap text-ink">
              {formatTaka(Number(item.lineTotal))}
            </b>
          </li>
        ))}
      </ul>

      <dl className="mt-4 mb-0 flex flex-col gap-2.5">
        <div className={rowClass}>
          <dt className="text-ink-2">Subtotal</dt>
          <dd className="m-0 font-medium text-ink">{formatTaka(Number(order.subtotal))}</dd>
        </div>
        {discount > 0 && (
          <div className={rowClass}>
            <dt className="text-ink-2">Coupon discount</dt>
            <dd className="m-0 font-medium text-[#1f8a4c]">−{formatTaka(discount)}</dd>
          </div>
        )}
        <div className={rowClass}>
          <dt className="text-ink-2">Delivery · {order.deliveryZoneName}</dt>
          <dd className={cn("m-0 font-medium text-ink", !Number(order.deliveryCharge) && "text-[#1f8a4c]")}>
            {freeOr(Number(order.deliveryCharge))}
          </dd>
        </div>
        <div className="mt-1 flex items-center justify-between gap-3 border-t border-[#f0ebe6] pt-3.5">
          <dt className="font-sans text-base leading-[1.2] font-semibold text-ink">Total</dt>
          <dd className="m-0 font-heading text-[22px] leading-none font-bold text-brand">{formatTaka(Number(order.total))}</dd>
        </div>
      </dl>
    </StoreCard>
  );
}
