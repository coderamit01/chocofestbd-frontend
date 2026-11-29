import { Icon } from "@/components/shared/icon";
import { AcceptedPayments } from "@/components/store/cart/accepted-payments";
import { CouponField } from "@/components/store/cart/coupon-field";
import { DeliveryAreaPicker } from "@/components/store/cart/delivery-area-picker";
import { SummaryCard, SummaryRow, SummaryTitle, SummaryTotal } from "@/components/store/cart/summary-parts";
import { StoreButton } from "@/components/store/ui/store-button";
import { TextLink } from "@/components/store/ui/text-link";
import { pluralItems } from "@/lib/store-cart";
import { freeOr, type OrderAmounts } from "@/lib/store-checkout";
import { formatTaka } from "@/lib/utils";
import type { DeliveryZone, PaymentMethodId } from "@/types/store-checkout";

type CartSummaryProps = {
  amounts: OrderAmounts;
  zones: DeliveryZone[];
  zone: DeliveryZone | null;
  payments: PaymentMethodId[];
  couponCode: string;
  couponInput: string;
  couponError?: string;
  couponBusy: boolean;
  error: string | null;
  onZone: (zone: DeliveryZone) => void;
  onCouponInput: (value: string) => void;
  onApplyCoupon: () => void;
  onRemoveCoupon: () => void;
};

export function CartSummary({
  amounts,
  zones,
  zone,
  payments,
  couponCode,
  couponInput,
  couponError,
  couponBusy,
  error,
  onZone,
  onCouponInput,
  onApplyCoupon,
  onRemoveCoupon,
}: CartSummaryProps) {
  return (
    <SummaryCard>
      <SummaryTitle>Order summary</SummaryTitle>
      {zones.length > 0 && <DeliveryAreaPicker zones={zones} value={zone?.id} onChange={onZone} />}
      <div className="flex flex-col gap-2.5 border-t border-dashed border-[#ece4de] pt-3.5">
        <SummaryRow label={`Subtotal (${pluralItems(amounts.count)})`} value={formatTaka(amounts.regular)} />
        {amounts.discount > 0 && (
          <SummaryRow saving label="Product discounts" value={`−${formatTaka(amounts.discount)}`} />
        )}
        {couponCode && (
          <SummaryRow
            saving
            label={
              <>
                Coupon {couponCode}{" "}
                <TextLink onClick={onRemoveCoupon} className="text-xs">
                  Remove
                </TextLink>
              </>
            }
            value={`−${formatTaka(amounts.coupon)}`}
          />
        )}
        {zone && (
          <SummaryRow label={`Delivery · ${zone.name}`} value={freeOr(amounts.delivery)} free={!amounts.delivery} />
        )}
      </div>
      {!couponCode && (
        <div className="flex flex-col gap-2 border-t border-dashed border-[#ebe3dd] pt-3">
          <CouponField
            value={couponInput}
            error={couponError}
            busy={couponBusy}
            onChange={onCouponInput}
            onApply={onApplyCoupon}
          />
        </div>
      )}
      <SummaryTotal total={formatTaka(amounts.total)} />
      {error && (
        <span role="alert" className="flex items-center gap-1.5 text-[12.5px] text-[#d92d20]">
          <Icon name="alert" size={14} strokeWidth={1.8} className="flex-none" />
          {error}
        </span>
      )}
      {amounts.savings > 0 && (
        <span className="rounded-[10px] bg-[#e6f6ec] px-3 py-[9px] text-center text-[13px] font-medium text-[#1f8a4c]">
          🎉 You’re saving {formatTaka(amounts.savings)} on this order
        </span>
      )}
      <StoreButton href="/checkout" className="h-14 text-[15.5px]">
        <Icon name="lock" size={17} strokeWidth={1.8} />
        Proceed to checkout
      </StoreButton>
      <AcceptedPayments methods={payments} />
    </SummaryCard>
  );
}
