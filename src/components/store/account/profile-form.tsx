"use client";

import { useState, useTransition, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { FormField } from "@/components/store/ui/form-field";
import { FormRow } from "@/components/store/ui/form-row";
import { StoreButton } from "@/components/store/ui/store-button";
import { StoreCard } from "@/components/store/ui/store-card";
import { TextInput } from "@/components/store/ui/text-input";
import { ApiError, apiErrorMessage } from "@/lib/api-client";
import { authClient } from "@/lib/auth-client";
import { normalizePhone, validateProfile } from "@/lib/store-account";
import { accountApi } from "@/services/store-account.client";
import type { Profile } from "@/types/profile";
import type { ProfileErrors, ProfileValues } from "@/types/store-account";

const fieldErrors = (error: unknown): ProfileErrors =>
  error instanceof ApiError
    ? Object.fromEntries(error.fieldErrors.map(({ field, message }) => [field, message]))
    : {};

export function ProfileForm({ profile }: { profile: Profile }) {
  const router = useRouter();
  const [values, setValues] = useState<ProfileValues>({ name: profile.name, phone: profile.phone ?? "" });
  const [errors, setErrors] = useState<ProfileErrors>({});
  const [saving, startSaving] = useTransition();

  const change = (field: keyof ProfileValues, value: string) => {
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
  };

  const save = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validateProfile(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;

    startSaving(async () => {
      try {
        await accountApi.updateProfile(profile.id, values);
        authClient.$store.notify("$sessionSignal");
        toast.success("Saved", { description: "Your profile is up to date" });
        router.refresh();
      } catch (error) {
        setErrors(fieldErrors(error));
        toast.error(apiErrorMessage(error));
      }
    });
  };

  return (
    <StoreCard as="section" aria-label="Profile details" className="max-w-[640px]">
      <form onSubmit={save} noValidate className="flex flex-col gap-3.5">
        <FormRow>
          <FormField label="Full name" error={errors.name} required>
            <TextInput
              name="name"
              autoComplete="name"
              value={values.name}
              onChange={(event) => change("name", event.target.value)}
            />
          </FormField>
          <FormField label="Mobile number" error={errors.phone}>
            <TextInput
              name="phone"
              type="tel"
              inputMode="numeric"
              autoComplete="tel"
              placeholder="01XXXXXXXXX"
              value={values.phone}
              onChange={(event) => change("phone", normalizePhone(event.target.value))}
            />
          </FormField>
        </FormRow>
        <FormRow>
          <FormField label="Email">
            <TextInput name="email" type="email" value={profile.email} readOnly />
          </FormField>
        </FormRow>
        <StoreButton type="submit" className="self-start" loading={saving}>
          Save changes
        </StoreButton>
      </form>
    </StoreCard>
  );
}
