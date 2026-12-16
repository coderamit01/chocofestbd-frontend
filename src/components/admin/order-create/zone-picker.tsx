import type { NewOrder } from "@/hooks/use-new-order";
import { formStyles } from "@/lib/form-styles";
import { cn, formatTaka } from "@/lib/utils";
import type { OrderZoneOption } from "@/types/order";

const zoneNote = (zone: OrderZoneOption) =>
  zone.isActive ? [formatTaka(zone.charge), zone.estimatedDays].filter(Boolean).join(" · ") : "Off in Settings";

export function ZonePicker({ order: { options, zone: selected, errors, update } }: { order: NewOrder }) {
  return (
    <div className="flex flex-col gap-2">
      <span id="delivery-zone" className={formStyles.label}>
        Delivery zone<span className={formStyles.required}>*</span>
      </span>
      <div className="@container">
        <div role="radiogroup" aria-labelledby="delivery-zone" className="grid grid-cols-4 gap-2.5 @max-[520px]:grid-cols-2">
          {options.zones.map((zone) => {
            const checked = zone.id === selected?.id;
            return (
              <button
                key={zone.id}
                type="button"
                role="radio"
                aria-checked={checked}
                disabled={!zone.isActive}
                onClick={() => update({ zoneId: zone.id })}
                className={cn(
                  "flex cursor-pointer flex-col items-start gap-0.5 rounded-[12px] border-[1.5px] px-3 py-[11px] text-left text-[13px] leading-[1.3] text-ink outline-none focus-visible:shadow-focus disabled:cursor-not-allowed disabled:opacity-50",
                  checked ? "border-brand bg-[#fff5ef]" : "border-[#eee6e0] bg-white"
                )}
              >
                <b className="font-semibold">{zone.name}</b>
                <small className="text-[11.5px] text-[#8a7f79]">{zoneNote(zone)}</small>
              </button>
            );
          })}
        </div>
      </div>
      {errors.zone && <span className={formStyles.error}>Choose a delivery zone.</span>}
    </div>
  );
}
