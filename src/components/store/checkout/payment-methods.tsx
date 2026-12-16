import { cn } from "cn";
import type { PaymentFields, PaymentMethodId, PaymentOption } from "@/types/store-checkout";
import { PaymentDetails } from "./payment-details";

type PaymentMethodsProps = {
  options: PaymentOption[];
  total: string;
  value: PaymentMethodId;
  fields: PaymentFields;
  errors: Partial<Record<keyof PaymentFields, string>>;
  onChange: (method: PaymentMethodId) => void;
  onField: (field: keyof PaymentFields, value: string) => void;
};

export function PaymentMethods({ options, total, value, fields, errors, onChange, onField }: PaymentMethodsProps) {
  return (
    <div className="flex flex-col gap-3.5">
      <div role="radiogroup" aria-label="Payment method" className="divide-y divide-[#e7e0da] overflow-hidden rounded-[10px] border border-[#ddd4cd]">
        {options.map((option) => {
          const selected = option.id === value;
          const open = selected && (option.advance || !!option.instructions);
          return (
            <div key={option.id} className={cn(selected ? "bg-[#faf8f6]" : "bg-white")}>
              <button
                type="button"
                role="radio"
                aria-checked={selected}
                onClick={() => onChange(option.id)}
                className="flex min-h-13 w-full cursor-pointer items-center gap-3 px-4 py-3 text-left outline-none focus-visible:shadow-[inset_0_0_0_2px_var(--brand)]"
              >
                <span
                  className={cn(
                    "size-4.5 flex-none rounded-full bg-white transition-[border] duration-150",
                    selected ? "border-[5px] border-brand" : "border-[1.5px] border-[#b9aea7]",
                  )}
                />
                <span className={cn("flex-1 font-sans text-sm leading-[1.3] text-ink", selected ? "font-semibold" : "font-medium")}>{option.title}</span>
                <span className="text-[12.5px] text-[#8a7f79]">{option.description}</span>
              </button>
              {open && <PaymentDetails option={option} total={total} fields={fields} errors={errors} onField={onField} />}
            </div>
          );
        })}
      </div>
    </div>
  );
}
