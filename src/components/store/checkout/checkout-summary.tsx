import { Icon } from "@/components/shared/icon";
import { CouponField } from "@/components/store/cart/coupon-field";
import { SummaryCard, SummaryRow, SummaryTitle, SummaryTotal } from "@/components/store/cart/summary-parts";
import { OrderLineItem } from "@/components/store/checkout/order-line-item";
import { TextLink } from "@/components/store/ui/text-link";
import { lineTotal } from "@/lib/store-cart";
import { freeOr, type OrderAmounts } from "@/lib/store-checkout";
import { formatTaka } from "@/lib/utils";
import type { CartLine } from "@/types/store-cart";

export type CheckoutSummaryProps = {
  lines: CartLine[];
  amounts: OrderAmounts;
  deliveryName?: string;
  couponCode: string;
  couponInput: string;
  couponError?: string;
  couponBusy: boolean;
  error: string | null;
  className?: string;
  onCouponInput: (value: string) => void;
  onApplyCoupon: () => void;
  onRemoveCoupon: () => void;
};

export function CheckoutSummary({
  lines,
  amounts,
  deliveryName,
  couponCode,
  couponInput,
  couponError,
  couponBusy,
  error,
  className,
  onCouponInput,
  onApplyCoupon,
  onRemoveCoupon,
}: CheckoutSummaryProps) {
  return (
    <SummaryCard className={className}>
      <SummaryTitle className="max-[900px]:hidden">Order summary</SummaryTitle>
      <div className="flex flex-col gap-3 border-b border-[#f0ebe6] pb-3.5">
        {lines.map((line) => (
          <OrderLineItem
            key={line.product.id}
            image={line.product.image}
            name={line.product.name}
            quantity={line.quantity}
            total={lineTotal(line)}
            note={line.issue}
          />
        ))}
      </div>
      <div className="flex flex-col gap-2 border-t border-dashed border-[#ebe3dd] pt-3">
        {couponCode ? (
          <div className="flex items-center gap-2 rounded-[12px] bg-[#e6f6ec] px-3 py-2.5 text-[13px] text-[#1f8a4c]">
            <Icon name="check" size={15} strokeWidth={1.8} />
            <span className="flex-1 text-[#2f5e41]">
              <b>{couponCode}</b> applied · you save {formatTaka(amounts.coupon)}
            </span>
            <TextLink onClick={onRemoveCoupon}>Remove</TextLink>
          </div>
        ) : (
          <CouponField
            value={couponInput}
            error={couponError}
            busy={couponBusy}
            onChange={onCouponInput}
            onApply={onApplyCoupon}
          />
        )}
      </div>
      <div className="flex flex-col gap-2.5">
        {/* Sale prices are already in the subtotal; only the coupon gets its own line */}
        <SummaryRow label="Subtotal" value={formatTaka(amounts.subtotal)} />
        {amounts.coupon > 0 && <SummaryRow saving label="Coupon discount" value={`−${formatTaka(amounts.coupon)}`} />}
        {deliveryName && (
          <SummaryRow label={`Delivery · ${deliveryName}`} value={freeOr(amounts.delivery)} free={!amounts.delivery} />
        )}
      </div>
      <SummaryTotal total={formatTaka(amounts.total)} />
      {error && (
        <span role="alert" className="flex items-center gap-1.5 text-[12.5px] text-[#d92d20]">
          <Icon name="alert" size={14} strokeWidth={1.8} className="flex-none" />
          {error}
        </span>
      )}
    </SummaryCard>
  );
}
