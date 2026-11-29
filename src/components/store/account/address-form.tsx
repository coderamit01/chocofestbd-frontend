"use client";

import { useEffect, useState, useTransition, type FormEvent } from "react";
import { toast } from "sonner";
import { FormField } from "@/components/store/ui/form-field";
import { FormRow } from "@/components/store/ui/form-row";
import { SelectMenu, type SelectMenuOption } from "@/components/store/ui/select-menu";
import { StoreButton } from "@/components/store/ui/store-button";
import { StoreCard } from "@/components/store/ui/store-card";
import { StoreCardTitle } from "@/components/store/ui/store-card-title";
import { TextArea } from "@/components/store/ui/text-area";
import { TextInput } from "@/components/store/ui/text-input";
import { ApiError, apiErrorMessage } from "@/lib/api-client";
import { normalizePhone, toAddressPayload, validateAddress } from "@/lib/store-account";
import { formatTaka } from "@/lib/utils";
import { addressApi } from "@/services/store-address.client";
import type { AddressErrors, AddressValues, AddressZone, LocationOption } from "@/types/store-account";

type AddressFormProps = {
  addressId?: string;
  initial: AddressValues;
  districts: LocationOption[];
  zones: AddressZone[];
  onCancel: () => void;
  onSaved: () => void;
};

const toOptions = (items: LocationOption[], placeholder: string): SelectMenuOption[] => [
  { value: "", label: placeholder },
  ...items.map(({ name }) => ({ value: name, label: name })),
];

const fieldErrors = (error: unknown): AddressErrors =>
  error instanceof ApiError
    ? Object.fromEntries(error.fieldErrors.map(({ field, message }) => [field, message]))
    : {};

export function AddressForm({ addressId, initial, districts, zones, onCancel, onSaved }: AddressFormProps) {
  const [values, setValues] = useState(initial);
  const [errors, setErrors] = useState<AddressErrors>({});
  const [areas, setAreas] = useState<LocationOption[]>([]);
  const [saving, startSaving] = useTransition();

  useEffect(() => {
    if (!values.district) return;
    let active = true;
    addressApi
      .areas(values.district)
      .then(({ data }) => active && setAreas(data ?? []))
      .catch((error) => active && toast.error(apiErrorMessage(error)));
    return () => {
      active = false;
    };
  }, [values.district]);

  const change = (field: keyof AddressValues, value: string) => {
    setValues((current) => ({ ...current, [field]: value, ...(field === "district" && { area: "" }) }));
    setErrors((current) => ({ ...current, [field]: undefined }));
    if (field === "district") setAreas([]);
  };

  const zoneOptions: SelectMenuOption[] = [
    { value: "", label: "Select delivery zone" },
    ...zones.map((zone) => ({ value: zone.id, label: `${zone.name} · ${formatTaka(zone.charge)}` })),
  ];

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validateAddress(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;

    startSaving(async () => {
      const payload = toAddressPayload(values);
      try {
        await (addressId ? addressApi.update(addressId, payload) : addressApi.create(payload));
        toast.success(addressId ? "Address updated" : "Address saved");
        onSaved();
      } catch (error) {
        setErrors(fieldErrors(error));
        toast.error(apiErrorMessage(error));
      }
    });
  };

  return (
    <StoreCard as="section" aria-labelledby="address-form-title">
      <StoreCardTitle id="address-form-title" as="h2" size="sm">
        {addressId ? "Edit address" : "New address"}
      </StoreCardTitle>
      <form onSubmit={submit} noValidate className="flex flex-col gap-3.5">
        <FormRow>
          <FormField label="Recipient name" required error={errors.recipientName} className="min-w-0">
            <TextInput
              autoComplete="name"
              value={values.recipientName}
              onChange={(event) => change("recipientName", event.target.value)}
            />
          </FormField>
          <FormField label="Mobile number" required error={errors.recipientPhone} className="min-w-0">
            <TextInput
              type="tel"
              inputMode="numeric"
              autoComplete="tel"
              placeholder="01XXXXXXXXX"
              value={values.recipientPhone}
              onChange={(event) => change("recipientPhone", normalizePhone(event.target.value))}
            />
          </FormField>
        </FormRow>
        <FormRow>
          <FormField label="District" required error={errors.district} className="min-w-0">
            <SelectMenu
              ariaLabel="District"
              options={toOptions(districts, "Select district")}
              value={values.district}
              onChange={(district) => change("district", district)}
            />
          </FormField>
          <FormField label="Area / Thana" required error={errors.area} className="min-w-0">
            <SelectMenu
              ariaLabel="Area"
              options={toOptions(areas, "Select area")}
              value={values.area}
              disabled={!areas.length}
              onChange={(area) => change("area", area)}
            />
          </FormField>
        </FormRow>
        <FormField label="Full address" required error={errors.address} className="min-w-0">
          <TextArea
            rows={2}
            autoComplete="street-address"
            placeholder="House, road, block, flat / floor"
            value={values.address}
            onChange={(event) => change("address", event.target.value)}
            className="min-h-[76px]"
          />
        </FormField>
        <FormRow>
          <FormField label="Delivery zone" required error={errors.deliveryZoneId} className="min-w-0">
            <SelectMenu
              ariaLabel="Delivery zone"
              options={zoneOptions}
              value={values.deliveryZoneId}
              onChange={(zone) => change("deliveryZoneId", zone)}
            />
          </FormField>
          <FormField label="Label" optional error={errors.label} className="min-w-0">
            <TextInput
              placeholder="e.g. Home, Office"
              maxLength={30}
              value={values.label}
              onChange={(event) => change("label", event.target.value)}
            />
          </FormField>
        </FormRow>
        <div className="flex gap-2.5">
          <StoreButton type="submit" size="md" loading={saving}>
            {addressId ? "Save address" : "Add address"}
          </StoreButton>
          <StoreButton variant="ghost" size="md" onClick={onCancel} disabled={saving}>
            Cancel
          </StoreButton>
        </div>
      </form>
    </StoreCard>
  );
}
