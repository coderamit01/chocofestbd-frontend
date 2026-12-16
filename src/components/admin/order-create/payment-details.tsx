import type { NewOrder } from "@/hooks/use-new-order";
import { formStyles } from "@/lib/form-styles";
import { cleanPhone } from "@/lib/new-order";
import { cn, formatTaka } from "@/lib/utils";
import type { NewOrderTotals } from "@/types/new-order";
import { AmountInput } from "./amount-input";
import { OrderField } from "./order-field";

const paidHint = (typed: string, totals: NewOrderTotals) => {
  if (!typed) return "Leave empty if only the delivery charge was paid.";
  return totals.due > 0 ? `${formatTaka(totals.due)} left to collect on delivery.` : "Fully paid — nothing to collect.";
};

export function PaymentDetails({ order: { form, errors, totals, update } }: { order: NewOrder }) {
  const isBank = form.method === "BANK_TRANSFER";

  return (
    <div className="grid grid-cols-2 gap-2.5">
      <OrderField label={isBank ? "Sender account" : "Sender number"} htmlFor="order-sender" error={errors.sender && "Enter an 11-digit number."}>
        <input
          id="order-sender"
          inputMode={isBank ? "text" : "tel"}
          maxLength={50}
          aria-invalid={errors.sender || undefined}
          value={form.sender}
          onChange={(event) => update({ sender: isBank ? event.target.value : cleanPhone(event.target.value) })}
          className={cn(formStyles.input, "tabular-nums")}
        />
      </OrderField>
      <OrderField label={isBank ? "Reference" : "TrxID"} htmlFor="order-trx" required>
        <input
          id="order-trx"
          maxLength={30}
          autoComplete="off"
          aria-invalid={errors.transactionId || undefined}
          value={form.transactionId}
          onChange={(event) => update({ transactionId: event.target.value.toUpperCase() })}
          className={cn(formStyles.input, "font-mono uppercase")}
        />
      </OrderField>
      <OrderField
        label="Amount paid"
        htmlFor="order-paid"
        className="col-span-full"
        error={errors.paid && "Add the amount the customer paid."}
        hint={paidHint(form.paid, totals)}
      >
        <AmountInput id="order-paid" value={form.paid} aria-invalid={errors.paid || undefined} onChange={(paid) => update({ paid })} />
      </OrderField>
      {errors.transactionId && (
        <span className={cn(formStyles.error, "col-span-full")}>
          {form.transactionId.trim() ? "Enter the full transaction ID, 6 to 30 letters and numbers." : "Add the transaction ID so the payment can be verified."}
        </span>
      )}
    </div>
  );
}
