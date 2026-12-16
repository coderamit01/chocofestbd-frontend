import type { InputHTMLAttributes } from "react";
import { formStyles } from "@/lib/form-styles";
import { cleanAmount } from "@/lib/new-order";
import { cn } from "@/lib/utils";

type AmountInputProps = Omit<InputHTMLAttributes<HTMLInputElement>, "onChange" | "value"> & {
  value: string;
  onChange: (value: string) => void;
};

export function AmountInput({ value, onChange, ...props }: AmountInputProps) {
  return (
    <div className={formStyles.inputGroup}>
      <span className={cn(formStyles.groupAddon, "pr-0")}>৳</span>
      <input inputMode="numeric" value={value} onChange={(event) => onChange(cleanAmount(event.target.value))} className={cn(formStyles.groupInput, "tabular-nums focus-visible:shadow-none")} {...props} />
    </div>
  );
}
