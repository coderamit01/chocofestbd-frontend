import { COURIERS } from "@/config/couriers";
import { cn } from "@/lib/utils";
import type { Courier } from "@/types/courier";

export function CourierLogo({ courier, className }: { courier: Courier; className?: string }) {
  const item = COURIERS.find(({ value }) => value === courier);

  return (
    <span
      className={cn("inline-flex size-8.5 flex-none items-center justify-center rounded-[9px] text-[11px] leading-none font-bold text-white", className)}
      style={{ background: item?.color }}
    >
      {item?.short}
    </span>
  );
}
