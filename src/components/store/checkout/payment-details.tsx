import { cn } from "cn";
import { Icon } from "@/components/shared/icon";
import { FormField } from "@/components/store/ui/form-field";
import { TextInput } from "@/components/store/ui/text-input";
import { hasBengali } from "@/lib/bengali";
import { copyWithToast } from "@/lib/clipboard";
import type { PaymentFields, PaymentOption } from "@/types/store-checkout";

type PaymentDetailsProps = {
  option: PaymentOption;
  total: string;
  fields: PaymentFields;
  errors: Partial<Record<keyof PaymentFields, string>>;
  onField: (field: keyof PaymentFields, value: string) => void;
};

export function PaymentDetails({ option, total, fields, errors, onField }: PaymentDetailsProps) {
  const isBank = option.id === "BANK_TRANSFER";

  return (
    <div className="flex flex-col gap-3.5 px-4 pb-4 pl-11.5 text-[13px] leading-[1.6] text-ink-2 max-[900px]:pl-4">
      {option.advance && (
        <div className="flex flex-col gap-2">
          <p className="m-0">
            {option.action} <b className="font-semibold text-ink">{total}</b> to this {isBank ? "account" : "number"}:
          </p>
          <dl className="m-0 flex flex-col gap-1.5">
            {option.details.map(({ label, value, copyable }) => (
              <div key={label} className="flex items-center justify-between gap-3">
                <dt className="text-[#8a7f79]">{label}</dt>
                <dd className="m-0 flex items-center gap-2 text-right font-medium text-ink">
                  <span className={cn(copyable && "text-[15px] font-semibold tabular-nums")}>{value}</span>
                  {copyable && (
                    <button
                      type="button"
                      aria-label={`Copy ${label.toLowerCase()}`}
                      onClick={() => copyWithToast(value)}
                      className="inline-flex h-7 cursor-pointer items-center gap-1 rounded-md border border-[#e0d8d1] bg-white px-2 text-xs font-medium text-ink-2 outline-none hover:border-[#c9bfb8] hover:text-ink focus-visible:shadow-focus"
                    >
                      <Icon name="copy" size={13} strokeWidth={1.8} />
                      Copy
                    </button>
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      )}
      {option.instructions && <p className={cn("m-0 whitespace-pre-line", hasBengali(option.instructions) && "font-bengali")}>{option.instructions}</p>}
      {option.advance && (
        <div className="grid grid-cols-2 gap-3 max-[700px]:grid-cols-1">
          <FormField label={isBank ? "Your account number" : "Your number"} required error={errors.paymentSender} className="min-w-0">
            <TextInput
              inputMode={isBank ? "text" : "numeric"}
              placeholder={isBank ? "" : "01XXXXXXXXX"}
              maxLength={30}
              value={fields.paymentSender}
              onChange={(event) => onField("paymentSender", event.target.value)}
              className="h-11"
            />
          </FormField>
          <FormField label="Transaction ID" required error={errors.paymentTransactionId} className="min-w-0">
            <TextInput
              placeholder="e.g. 8N7A6D5C4B"
              maxLength={30}
              value={fields.paymentTransactionId}
              onChange={(event) => onField("paymentTransactionId", event.target.value.toUpperCase())}
              className="h-11 uppercase placeholder:normal-case"
            />
          </FormField>
        </div>
      )}
    </div>
  );
}
