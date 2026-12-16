import { Icon } from "@/components/shared/icon";
import { Button } from "@/components/ui/button";
import type { NewOrder } from "@/hooks/use-new-order";
import { copyWithToast } from "@/lib/clipboard";
import { formStyles } from "@/lib/form-styles";
import { cleanPhone } from "@/lib/new-order";
import { cn } from "@/lib/utils";
import { OrderField } from "./order-field";

const transactionError = (transactionId: string) =>
  transactionId.trim() ? "Use 6 to 30 letters and numbers." : "Add the transaction ID.";

type PaymentDetailsProps = { order: NewOrder; accountNumber: string };

export function PaymentDetails({ order: { form, errors, update }, accountNumber }: PaymentDetailsProps) {
  const isBank = form.method === "BANK_TRANSFER";

  return (
    <div className="flex flex-col gap-3.5 px-4 pb-4">
      {accountNumber && (
        <div className="flex items-center justify-between gap-3 text-[13px]">
          <span className="text-ink-3">{isBank ? "Your account" : "Your number"}</span>
          <span className="flex items-center gap-2">
            <b className="text-[15px] font-semibold text-ink tabular-nums">{accountNumber}</b>
            <Button variant="outline" size="xs" onClick={() => copyWithToast(accountNumber)}>
              <Icon name="copy" strokeWidth={1.8} />
              Copy
            </Button>
          </span>
        </div>
      )}
      <div className="grid grid-cols-2 gap-3">
        <OrderField
          label={isBank ? "Sent from" : "Sender number"}
          htmlFor="order-sender"
          required
          error={errors.sender && (isBank ? "Add the account number." : "Enter an 11-digit number.")}
        >
          <input
            id="order-sender"
            inputMode={isBank ? "text" : "tel"}
            placeholder={isBank ? undefined : "01XXXXXXXXX"}
            maxLength={30}
            aria-invalid={errors.sender || undefined}
            value={form.sender}
            onChange={(event) => update({ sender: isBank ? event.target.value : cleanPhone(event.target.value) })}
            className={cn(formStyles.input, "bg-surface tabular-nums")}
          />
        </OrderField>
        <OrderField label="Transaction ID" htmlFor="order-trx" required error={errors.transactionId && transactionError(form.transactionId)}>
          <input
            id="order-trx"
            placeholder="8N7A6D5C4B"
            maxLength={30}
            autoComplete="off"
            aria-invalid={errors.transactionId || undefined}
            value={form.transactionId}
            onChange={(event) => update({ transactionId: event.target.value.toUpperCase() })}
            className={cn(formStyles.input, "bg-surface uppercase placeholder:normal-case")}
          />
        </OrderField>
      </div>
    </div>
  );
}
