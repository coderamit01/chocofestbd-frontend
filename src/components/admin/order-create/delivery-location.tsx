"use client";

import { useState } from "react";
import { SelectMenu } from "@/components/shared/select-menu";
import { Button } from "@/components/ui/button";
import type { NewOrder } from "@/hooks/use-new-order";
import { orderCreateStyles as styles } from "./order-create-styles";
import { OrderField } from "./order-field";

const asOptions = (placeholder: string, items: { name: string }[]) => [
  { value: "", label: placeholder },
  ...items.map(({ name }) => ({ value: name, label: name })),
];

export function DeliveryLocation({ order }: { order: NewOrder }) {
  const { form, errors, options, district, area, changeLocation } = order;
  const [editing, setEditing] = useState(false);

  if (!form.address.trim()) return null;

  if (district && area && !editing) {
    return (
      <p className="-mt-3 text-[12.5px] text-ink-3">
        {area}, {district} ·{" "}
        <Button variant="link" className="text-[12.5px]" onClick={() => setEditing(true)}>
          Change
        </Button>
      </p>
    );
  }

  const areas = options.districts.find((item) => item.name === district)?.areas ?? [];

  return (
    <div className={styles.twoColumns}>
      <OrderField label="District" required error={errors.location && !district && "Choose a district."}>
        <SelectMenu
          ariaLabel="District"
          options={asOptions("Choose district", options.districts)}
          value={district}
          invalid={errors.location && !district}
          onChange={(value) => {
            setEditing(true);
            changeLocation(value, "");
          }}
        />
      </OrderField>
      <OrderField label="Area" required error={errors.location && !!district && !area && "Choose an area."}>
        <SelectMenu
          ariaLabel="Area"
          options={asOptions("Choose area", areas)}
          value={area}
          disabled={!district}
          invalid={errors.location && !!district && !area}
          onChange={(value) => {
            changeLocation(district, value);
            setEditing(false);
          }}
        />
      </OrderField>
    </div>
  );
}
