import type { ComponentProps } from "react";
import { cn } from "cn";
import { customerAuthStyles } from "@/lib/customer-auth-styles";

type CustomerInputProps = ComponentProps<"input"> & { invalid?: boolean };

export function CustomerInput({ id, invalid, className, ...props }: CustomerInputProps) {
  return (
    <input
      id={id}
      aria-invalid={invalid || undefined}
      aria-describedby={invalid ? `${id}-error` : undefined}
      className={cn(customerAuthStyles.input, className)}
      {...props}
    />
  );
}
