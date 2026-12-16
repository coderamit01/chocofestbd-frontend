import { COURIERS } from "@/config/couriers";
import { cn } from "@/lib/utils";
import type { Courier } from "@/types/courier";
import { CourierLogo } from "./courier-logo";

type CourierPickerProps = {
  value: Courier;
  enabled: Record<Courier, boolean>;
  onChange: (courier: Courier) => void;
};

export function CourierPicker({ value, enabled, onChange }: CourierPickerProps) {
  return (
    <div role="radiogroup" aria-label="Courier" className="grid grid-cols-2 gap-2.5">
      {COURIERS.map((courier) => {
        const selected = courier.value === value;
        const available = enabled[courier.value];

        return (
          <button
            key={courier.value}
            type="button"
            role="radio"
            aria-checked={selected}
            disabled={!available}
            onClick={() => onChange(courier.value)}
            className={cn(
              "flex cursor-pointer items-center gap-2.5 rounded-[12px] border-[1.5px] p-2.5 text-left text-[13.5px] leading-[1.25] text-ink disabled:cursor-not-allowed disabled:opacity-50",
              selected ? "border-brand bg-brand-50" : "border-[#eee6e0] bg-surface"
            )}
          >
            <CourierLogo courier={courier.value} />
            <span className="flex min-w-0 flex-col gap-px">
              <b className="font-semibold">{courier.name}</b>
              <small className="text-[11.5px] text-[#8a7f79]">{available ? courier.tagline : "Off in settings"}</small>
            </span>
          </button>
        );
      })}
    </div>
  );
}
