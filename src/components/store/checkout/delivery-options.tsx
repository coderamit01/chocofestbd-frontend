import { cn } from "cn";
import { Icon } from "@/components/shared/icon";
import { ChoiceOption } from "@/components/store/checkout/choice-option";
import { deliveryDays, freeOr } from "@/lib/store-checkout";
import type { DeliveryZone } from "@/types/store-checkout";

type DeliveryOptionsProps = {
  zones: DeliveryZone[];
  value?: string;
  onChange: (zone: DeliveryZone) => void;
};

export function DeliveryOptions({ zones, value, onChange }: DeliveryOptionsProps) {
  return (
    <div role="radiogroup" aria-label="Delivery option" className="flex flex-col gap-2.5">
      {zones.map((zone) => {
        const selected = zone.id === value;
        return (
          <ChoiceOption
            key={zone.id}
            selected={selected}
            title={zone.name}
            description={deliveryDays(zone)}
            onSelect={() => onChange(zone)}
            leading={
              <span
                className={cn(
                  "flex size-[42px] flex-none items-center justify-center rounded-[12px] max-[900px]:size-9",
                  selected ? "bg-white text-brand" : "bg-[#f6f3f0] text-ink-2",
                )}
              >
                <Icon name="truck" size={20} strokeWidth={1.8} />
              </span>
            }
            trailing={<span className="font-heading text-[15px] leading-none font-bold">{freeOr(zone.charge)}</span>}
          />
        );
      })}
    </div>
  );
}
