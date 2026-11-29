"use client";

import type { FormEventHandler } from "react";
import type { FieldErrors } from "react-hook-form";
import { Icon } from "@/components/shared/icon";
import { FormField } from "@/components/store/ui/form-field";
import { SelectMenu } from "@/components/store/ui/select-menu";
import { TextArea } from "@/components/store/ui/text-area";
import { TextInput } from "@/components/store/ui/text-input";
import { TextLink } from "@/components/store/ui/text-link";
import { CHECKOUT_FORM_ID, CHECKOUT_NOTE_MAX } from "@/config/store-checkout";
import { isValidPhone, type CheckoutValues } from "@/lib/validations/checkout";

export type AddressField = "phone" | "name" | "district" | "area" | "address" | "email" | "note";

type ContactAddressFormProps = {
  values: CheckoutValues;
  errors: FieldErrors<CheckoutValues>;
  welcomeName: string | null;
  districts: string[];
  areas: string[] | null;
  onField: (field: AddressField, value: string) => void;
  onClearKnown: () => void;
  onSubmit: FormEventHandler<HTMLFormElement>;
};

const toOptions = (placeholder: string, items: string[]) => [
  { value: "", label: placeholder },
  ...items.map((item) => ({ value: item, label: item })),
];

export function ContactAddressForm({
  values,
  errors,
  welcomeName,
  districts,
  areas,
  onField,
  onClearKnown,
  onSubmit,
}: ContactAddressFormProps) {
  const areaPlaceholder = !values.district ? "Choose district first" : areas ? "Select area" : "Loading areas…";

  return (
    <form
      id={CHECKOUT_FORM_ID}
      noValidate
      onSubmit={onSubmit}
      className="grid grid-cols-2 items-start gap-4 max-[700px]:grid-cols-1"
    >
      <FormField
        label="Mobile number"
        required
        error={errors.phone?.message}
        valid={isValidPhone(values.phone)}
        className="min-w-0"
      >
        <TextInput
          type="tel"
          inputMode="numeric"
          autoComplete="tel-national"
          placeholder="01XXXXXXXXX"
          maxLength={11}
          leading="+88"
          value={values.phone}
          onChange={(event) => onField("phone", event.target.value)}
          className="h-12 text-base font-medium tracking-[0.04em]"
        />
      </FormField>
      <FormField label="Full name" required error={errors.name?.message} className="min-w-0">
        <TextInput
          type="text"
          autoComplete="name"
          placeholder="e.g. Rafiul Islam"
          maxLength={100}
          value={values.name}
          onChange={(event) => onField("name", event.target.value)}
          className="h-12"
        />
      </FormField>
      {welcomeName && (
        <div className="col-span-full flex gap-2.5 rounded-[12px] bg-[#e6f6ec] px-3.5 py-3 text-[13px] leading-[1.5] text-[#1f8a4c]">
          <Icon name="check" size={16} strokeWidth={1.8} className="mt-0.5 flex-none" />
          <span className="text-[#2f5e41]">
            <b>Welcome back, {welcomeName}!</b> We filled in your saved address.{" "}
            <TextLink onClick={onClearKnown}>Use a different one</TextLink>
          </span>
        </div>
      )}
      <FormField label="District" required error={errors.district?.message} className="min-w-0">
        <SelectMenu
          ariaLabel="District"
          name="district"
          options={toOptions("Select district", districts)}
          value={values.district}
          onChange={(district) => onField("district", district)}
          triggerClassName="h-12"
        />
      </FormField>
      <FormField label="Area / Thana" required error={errors.area?.message} className="min-w-0">
        <SelectMenu
          ariaLabel="Area"
          name="area"
          options={toOptions(areaPlaceholder, areas ?? [])}
          value={values.area}
          disabled={!areas?.length}
          onChange={(area) => onField("area", area)}
          triggerClassName="h-12"
        />
      </FormField>
      <FormField label="Full address" required error={errors.address?.message} className="col-span-full min-w-0">
        <TextArea
          rows={2}
          autoComplete="street-address"
          placeholder="House, road, block, flat / floor"
          maxLength={300}
          value={values.address}
          onChange={(event) => onField("address", event.target.value)}
          className="min-h-[76px]"
        />
      </FormField>
      <FormField label="Email" optional error={errors.email?.message} className="col-span-full min-w-0">
        <TextInput
          type="email"
          autoComplete="email"
          placeholder="For the invoice"
          value={values.email}
          onChange={(event) => onField("email", event.target.value)}
          className="h-12"
        />
      </FormField>
      <FormField label="Order note" optional error={errors.note?.message} className="col-span-full min-w-0">
        <TextArea
          rows={2}
          maxLength={CHECKOUT_NOTE_MAX}
          placeholder="e.g. Call before coming, gate code 1203, preferred delivery time"
          value={values.note}
          onChange={(event) => onField("note", event.target.value)}
          className="min-h-[76px]"
        />
      </FormField>
    </form>
  );
}
