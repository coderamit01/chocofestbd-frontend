import { cn } from "cn";
import { ChoiceOption } from "@/components/store/checkout/choice-option";
import { FormField } from "@/components/store/ui/form-field";
import { TextInput } from "@/components/store/ui/text-input";
import { PAYMENT_STYLES } from "@/config/store-checkout";
import type { PaymentMethodId, PaymentOption } from "@/types/store-checkout";

type PaymentFields = {
  paymentSender: string;
  paymentTransactionId: string;
};

type PaymentMethodsProps = {
  options: PaymentOption[];
  value: PaymentMethodId;
  fields: PaymentFields;
  errors: Partial<Record<keyof PaymentFields, string>>;
  onChange: (method: PaymentMethodId) => void;
  onField: (field: keyof PaymentFields, value: string) => void;
};

export function PaymentMethods({ options, value, fields, errors, onChange, onField }: PaymentMethodsProps) {
  return (
    <div role="radiogroup" aria-label="Payment method" className="flex flex-col gap-2.5">
      {options.map((option) => {
        const selected = option.id === value;
        const style = PAYMENT_STYLES[option.id];
        const open = selected && (option.advance || option.instructions);
        return (
          <div key={option.id} className={cn("rounded-2xl", selected && "shadow-[0_0_0_3px_rgba(238,86,21,0.1)]")}>
            <ChoiceOption
              selected={selected}
              title={option.title}
              description={style.description}
              onSelect={() => onChange(option.id)}
              className={cn(open && "rounded-t-2xl rounded-b-none")}
              leading={
                <span
                  className={cn(
                    "flex size-[42px] flex-none items-center justify-center rounded-[12px] font-heading text-[13px] leading-none font-extrabold text-white max-[900px]:size-9",
                    style.logo,
                  )}
                >
                  {style.mark}
                </span>
              }
            />
            {open && (
              <div className="flex flex-col gap-3 rounded-b-2xl border-[1.5px] border-t-0 border-brand bg-[#fffaf6] pt-3 pr-4 pb-3.5 pl-[52px] text-[13px] leading-[1.55] text-ink-2 max-[900px]:pt-2.5 max-[900px]:pr-3 max-[900px]:pb-3 max-[900px]:pl-11 max-[900px]:text-[12.5px]">
                {option.details.length > 0 && (
                  <dl className="m-0 flex flex-col gap-1">
                    {option.details.map((detail) => (
                      <div key={detail.label} className="flex flex-wrap gap-x-1.5">
                        <dt className="text-[#8a7f79]">{detail.label}:</dt>
                        <dd className="m-0 font-semibold text-ink">{detail.value}</dd>
                      </div>
                    ))}
                  </dl>
                )}
                {option.instructions && <p className="m-0">{option.instructions}</p>}
                {option.advance && (
                  <div className="grid grid-cols-2 gap-3 max-[700px]:grid-cols-1">
                    <FormField label="Sent from" required error={errors.paymentSender} className="min-w-0">
                      <TextInput
                        inputMode={option.id === "BANK_TRANSFER" ? "text" : "numeric"}
                        placeholder={option.id === "BANK_TRANSFER" ? "Your account number" : "01XXXXXXXXX"}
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
                        className="h-11 uppercase"
                      />
                    </FormField>
                  </div>
                )}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
