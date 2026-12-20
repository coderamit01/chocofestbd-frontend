import type { ComponentProps } from "react";
import { cn } from "cn";

type CustomerPhoneInputProps = ComponentProps<"input"> & { invalid?: boolean };

export function CustomerPhoneInput({ id, invalid, ...props }: CustomerPhoneInputProps) {
  return (
    <div
      className={cn(
        "flex items-stretch overflow-hidden rounded-[14px] border border-[#e6dcd4] bg-white focus-within:border-brand focus-within:shadow-[0_0_0_3px_#ffe8db]",
        invalid && "border-[#d93025]",
      )}
    >
      <span className="flex items-center border-r border-[#eee6e0] bg-[#f8f6f4] px-3.5 font-sans text-[15px] leading-none font-medium text-[#5f5450]">
        +88
      </span>
      <input
        id={id}
        type="tel"
        inputMode="tel"
        aria-invalid={invalid || undefined}
        aria-describedby={invalid ? `${id}-error` : undefined}
        className="h-13 min-w-0 flex-1 border-0 bg-transparent px-3.5 font-sans text-base leading-none font-medium tracking-[0.02em] text-ink outline-0 placeholder:text-[#a69b95]"
        {...props}
      />
    </div>
  );
}
