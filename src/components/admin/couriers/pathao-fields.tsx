import { PATHAO_DELIVERY_TYPES, PATHAO_ITEM_TYPES, PATHAO_WEIGHT } from "@/config/couriers";
import type { CourierForm, useCourierBooking } from "@/hooks/use-courier-booking";
import { formStyles } from "@/lib/form-styles";
import { cn } from "@/lib/utils";
import { NativeSelect } from "./native-select";

type PathaoFieldsProps = Pick<ReturnType<typeof useCourierBooking>, "locations" | "update" | "weightInvalid" | "quantityInvalid"> & {
  form: CourierForm;
};

type SelectFieldProps = {
  id: string;
  label: string;
  value: string;
  options: { value: string; label: string }[];
  placeholder?: string;
  disabled?: boolean;
  wide?: boolean;
  onChange: (value: string) => void;
};

function SelectField({ id, label, wide, onChange, ...props }: SelectFieldProps) {
  return (
    <div className={cn(formStyles.field, wide && "col-span-full")}>
      <label className={formStyles.label} htmlFor={id}>
        {label}
      </label>
      <NativeSelect id={id} className="h-9 border-transparent pl-3 text-[13px]" onChange={(event) => onChange(event.target.value)} {...props} />
    </div>
  );
}

export function PathaoFields({ form, update, locations, weightInvalid, quantityInvalid }: PathaoFieldsProps) {
  const { stores, cities, zones, areas } = locations;

  return (
    <div className="grid grid-cols-2 gap-2.5">
      <SelectField
        wide
        id="pathao-store"
        label="Pickup store"
        value={form.storeId}
        placeholder="Choose a store"
        options={stores.map((store) => ({ value: String(store.store_id), label: `${store.store_name}${store.is_default_store ? " (default)" : ""}` }))}
        onChange={(storeId) => update({ storeId })}
      />
      <SelectField
        id="pathao-city"
        label="City"
        value={form.cityId}
        placeholder="Choose"
        options={cities.map((city) => ({ value: String(city.city_id), label: city.city_name }))}
        onChange={(cityId) => update({ cityId })}
      />
      <SelectField
        id="pathao-zone"
        label="Zone"
        value={form.zoneId}
        placeholder="Choose"
        disabled={!form.cityId}
        options={zones.map((zone) => ({ value: String(zone.zone_id), label: zone.zone_name }))}
        onChange={(zoneId) => update({ zoneId })}
      />
      <SelectField
        wide
        id="pathao-area"
        label="Area"
        value={form.areaId}
        placeholder="Detect from address"
        disabled={!form.zoneId}
        options={areas.map((area) => ({ value: String(area.area_id), label: area.area_name }))}
        onChange={(areaId) => update({ areaId })}
      />
      <SelectField
        id="pathao-delivery"
        label="Delivery"
        value={form.deliveryType}
        options={PATHAO_DELIVERY_TYPES}
        onChange={(deliveryType) => update({ deliveryType })}
      />
      <SelectField
        id="pathao-item-type"
        label="Item type"
        value={form.itemType}
        options={PATHAO_ITEM_TYPES}
        onChange={(itemType) => update({ itemType })}
      />
      <div className={formStyles.field}>
        <label className={formStyles.label} htmlFor="pathao-weight">
          Weight
        </label>
        <div className={formStyles.inputGroup}>
          <input
            id="pathao-weight"
            inputMode="decimal"
            value={form.weight}
            aria-invalid={weightInvalid || undefined}
            onChange={(event) => update({ weight: event.target.value })}
            className={cn(formStyles.groupInput, "tabular-nums")}
          />
          <span className={formStyles.groupAddon}>kg</span>
        </div>
      </div>
      <div className={formStyles.field}>
        <label className={formStyles.label} htmlFor="pathao-quantity">
          Quantity
        </label>
        <input
          id="pathao-quantity"
          inputMode="numeric"
          value={form.quantity}
          aria-invalid={quantityInvalid || undefined}
          onChange={(event) => update({ quantity: event.target.value })}
          className={cn(formStyles.input, "tabular-nums")}
        />
      </div>
      {weightInvalid && (
        <span className={cn(formStyles.error, "col-span-full")}>
          Pathao takes {PATHAO_WEIGHT.min} to {PATHAO_WEIGHT.max} kg.
        </span>
      )}
      <div className={cn(formStyles.field, "col-span-full")}>
        <label className={formStyles.label} htmlFor="pathao-description">
          Item description
        </label>
        <input
          id="pathao-description"
          value={form.description}
          maxLength={200}
          onChange={(event) => update({ description: event.target.value })}
          className={formStyles.input}
        />
      </div>
    </div>
  );
}
