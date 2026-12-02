import type { SelectHTMLAttributes } from "react";
import { Icon } from "@/components/shared/icon";
import { formStyles } from "@/lib/form-styles";
import { cn } from "@/lib/utils";

type NativeSelectProps = Omit<SelectHTMLAttributes<HTMLSelectElement>, "children"> & {
  options: { value: string; label: string }[];
  placeholder?: string;
};

/** A plain select styled like the form inputs. Long lists (like Pathao zones) keep the browser’s type-to-find. */
export function NativeSelect({ options, placeholder, className, ...props }: NativeSelectProps) {
  return (
    <div className="relative">
      <select {...props} className={cn(formStyles.input, "cursor-pointer appearance-none pr-9 disabled:cursor-not-allowed", className)}>
        {placeholder !== undefined && <option value="">{placeholder}</option>}
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      <Icon
        name="chevronDown"
        size={16}
        strokeWidth={1.8}
        className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 text-ink-3"
      />
    </div>
  );
}
