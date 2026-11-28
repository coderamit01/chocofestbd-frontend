import { cn } from "cn";

const BASE =
  "inline-flex h-[50px] items-center justify-center gap-2 whitespace-nowrap rounded-[14px] px-5 font-sans text-[14.5px] leading-none font-semibold transition-[transform,filter,border-color,color] duration-150 hover:-translate-y-px hover:brightness-[1.04]";

const VARIANTS = {
  primary: "bg-linear-to-b from-brand-light to-brand text-white shadow-store-btn hover:text-white",
  ghost: "border-[1.5px] border-store-field-line bg-white text-ink hover:border-brand hover:text-brand-text",
};

export function storeButtonClass(variant: keyof typeof VARIANTS = "primary", className?: string) {
  return cn(BASE, VARIANTS[variant], className);
}
