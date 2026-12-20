import type { ReactNode } from "react";
import { customerAuthStyles } from "@/lib/customer-auth-styles";

type CustomerFieldProps = {
  id: string;
  label: string;
  note?: string;
  action?: ReactNode;
  error?: string;
  children: ReactNode;
};

export function CustomerField({ id, label, note, action, error, children }: CustomerFieldProps) {
  const labelNode = (
    <label htmlFor={id} className={customerAuthStyles.label}>
      {label}
      {note && <span className="font-normal text-[#8a7f79]"> · {note}</span>}
    </label>
  );

  return (
    <div>
      {action ? (
        <div className="flex items-center justify-between gap-3">
          {labelNode}
          {action}
        </div>
      ) : (
        labelNode
      )}
      {children}
      {error && (
        <span id={`${id}-error`} role="alert" className={customerAuthStyles.error}>
          {error}
        </span>
      )}
    </div>
  );
}
