import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type OrderSectionProps = {
  title: string;
  action?: ReactNode;
  className?: string;
  children: ReactNode;
};

export function OrderSection({ title, action, className, children }: OrderSectionProps) {
  return (
    <section className={cn("flex min-w-0 flex-col gap-4 rounded-xl bg-card px-6 py-5.5 max-[900px]:p-4.5", className)}>
      <div className="flex items-center justify-between gap-3">
        <h2 className="font-heading text-lg leading-[1.3] font-semibold text-ink">{title}</h2>
        {action}
      </div>
      {children}
    </section>
  );
}
