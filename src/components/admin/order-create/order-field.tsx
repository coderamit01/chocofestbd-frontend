import type { ReactNode } from "react";
import { formStyles } from "@/lib/form-styles";
import { cn } from "@/lib/utils";

type OrderFieldProps = {
  label: string;
  htmlFor?: string;
  required?: boolean;
  error?: string | false;
  hint?: ReactNode;
  className?: string;
  children: ReactNode;
};

export function OrderField({ label, htmlFor, required, error, hint, className, children }: OrderFieldProps) {
  const Label = htmlFor ? "label" : "span";

  return (
    <div className={cn(formStyles.field, className)}>
      <Label htmlFor={htmlFor} className={formStyles.label}>
        {label}
        {required && <span className={formStyles.required}>*</span>}
      </Label>
      {children}
      {error && <span className={formStyles.error}>{error}</span>}
      {hint && <span className={formStyles.hint}>{hint}</span>}
    </div>
  );
}
