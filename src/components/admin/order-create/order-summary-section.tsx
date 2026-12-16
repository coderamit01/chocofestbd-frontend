import { Fragment } from "react";
import { Button } from "@/components/ui/button";
import type { NewOrder } from "@/hooks/use-new-order";
import { formStyles } from "@/lib/form-styles";
import { isPaymentRequest } from "@/lib/new-order";
import { methodLabel, plural } from "@/lib/order-display";
import { cn, formatTaka } from "@/lib/utils";
import { AmountInput } from "./amount-input";
import { OrderField } from "./order-field";
import { OrderSection } from "./order-section";

type SummaryRow = { label: string; value: string; className?: string; labelClassName?: string; valueClassName?: string };

const couponNote = ({ form, errors, coupon, lines }: NewOrder) => {
  if (form.coupon.trim() && !coupon.code) return errors.coupon ? { error: "Press Apply to use this code, or clear it." } : { hint: "Press Apply to use this code." };
  if (!coupon.code) return { hint: "Codes are checked against limits and dates." };
  if (!lines.length) return { hint: "Add a product to check this code." };
  if (coupon.message) return coupon.ok ? { hint: coupon.message } : { error: coupon.message };
  return { hint: "Checking code…" };
};

const summaryRows = ({ form, totals, zone }: NewOrder): SummaryRow[] => {
  const requested = isPaymentRequest(form);

  return [
    { label: `Subtotal · ${plural(totals.units, "item")}`, value: formatTaka(totals.subtotal) },
    ...(totals.discount > 0 ? [{ label: "Discount", value: `−${formatTaka(totals.discount)}`, valueClassName: "text-success" }] : []),
    { label: `Delivery · ${zone?.name ?? "choose zone"}`, value: formatTaka(totals.delivery) },
    {
      label: "Total",
      value: formatTaka(totals.total),
      className: "border-t border-[#efe6df] pt-3 font-semibold text-ink",
      labelClassName: "text-base",
      valueClassName: "font-heading text-[22px] leading-none",
    },
    ...(totals.paid > 0 ? [{ label: `Paid by ${methodLabel(form.method)}`, value: `−${formatTaka(totals.paid)}` }] : []),
    {
      label: requested ? "Paid online before delivery" : "Collect on delivery",
      value: formatTaka(requested ? totals.total : totals.due),
      labelClassName: "font-semibold text-ink",
      valueClassName: "font-semibold text-brand-text",
    },
  ];
};

export function OrderSummarySection({ order }: { order: NewOrder }) {
  const { form, totals, coupon, update, updateCoupon, applyCoupon, create, isCreating } = order;

  return (
    <OrderSection title="Summary">
      <OrderField label="Coupon" htmlFor="order-coupon" {...couponNote(order)}>
        <div className="flex items-center gap-2">
          <input
            id="order-coupon"
            placeholder="Code"
            autoComplete="off"
            maxLength={30}
            aria-invalid={(!!coupon.message && !coupon.ok) || undefined}
            value={form.coupon}
            onChange={(event) => updateCoupon(event.target.value)}
            onKeyDown={(event) => event.key === "Enter" && applyCoupon()}
            className={cn(formStyles.input, "uppercase")}
          />
          <Button variant="soft" onClick={applyCoupon}>
            Apply
          </Button>
        </div>
      </OrderField>
      <OrderField label="Extra discount" htmlFor="order-discount">
        <AmountInput id="order-discount" placeholder="0" value={form.discount} onChange={(discount) => update({ discount })} />
      </OrderField>
      <dl className="m-0 grid grid-cols-[1fr_auto] gap-x-4 gap-y-2.5 text-sm">
        {summaryRows(order).map((row) => (
          <Fragment key={row.label}>
            <dt className={cn("text-ink-2", row.className, row.labelClassName)}>{row.label}</dt>
            <dd className={cn("m-0 text-right tabular-nums", row.className, row.valueClassName)}>{row.value}</dd>
          </Fragment>
        ))}
      </dl>
      <Button size="lg" onClick={create} aria-busy={isCreating} className="w-full">
        {isCreating ? "Creating order…" : `Create order · ${formatTaka(totals.total)}`}
      </Button>
    </OrderSection>
  );
}
