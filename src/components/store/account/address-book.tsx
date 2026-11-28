"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Icon } from "@/components/shared/icon";
import { StoreButton } from "@/components/store/ui/store-button";
import { EMPTY_ADDRESS_VALUES } from "@/config/store-account";
import { apiErrorMessage } from "@/lib/api-client";
import { toAddressValues } from "@/lib/store-account";
import { addressApi } from "@/services/store-address.client";
import type { AddressZone, LocationOption, SavedAddress } from "@/types/store-account";
import { AccountEmpty } from "./account-empty";
import { AccountHeading } from "./account-heading";
import { AddressCard } from "./address-card";
import { AddressForm } from "./address-form";

type AddressBookProps = {
  addresses: SavedAddress[];
  districts: LocationOption[];
  zones: AddressZone[];
};

const NEW_ADDRESS = "new";

export function AddressBook({ addresses, districts, zones }: AddressBookProps) {
  const router = useRouter();
  const [editing, setEditing] = useState<string | null>(null);
  const [busy, startBusy] = useTransition();
  const editingAddress = addresses.find((address) => address.id === editing);

  const run = (action: () => Promise<unknown>, success: string) =>
    startBusy(async () => {
      try {
        await action();
        toast.success(success);
        router.refresh();
      } catch (error) {
        toast.error(apiErrorMessage(error));
      }
    });

  const remove = (address: SavedAddress) => {
    if (!window.confirm(`Delete the address for ${address.recipientName}?`)) return;
    run(() => addressApi.remove(address.id), "Address deleted");
  };

  const saved = () => {
    setEditing(null);
    router.refresh();
  };

  return (
    <>
      <AccountHeading title="Saved addresses">
        <StoreButton variant="ghost" className="h-[42px]" onClick={() => setEditing(NEW_ADDRESS)}>
          <Icon name="plus" size={16} strokeWidth={1.8} />
          Add address
        </StoreButton>
      </AccountHeading>
      {editing && (
        <AddressForm
          key={editing}
          addressId={editingAddress?.id}
          initial={editingAddress ? toAddressValues(editingAddress) : EMPTY_ADDRESS_VALUES}
          districts={districts}
          zones={zones}
          onCancel={() => setEditing(null)}
          onSaved={saved}
        />
      )}
      {addresses.length ? (
        <div className="grid grid-cols-2 gap-3.5 max-[900px]:grid-cols-1">
          {addresses.map((address) => (
            <AddressCard
              key={address.id}
              address={address}
              busy={busy}
              onEdit={() => setEditing(address.id)}
              onMakeDefault={() => run(() => addressApi.setDefault(address.id), "Default address updated")}
              onDelete={() => remove(address)}
            />
          ))}
        </div>
      ) : (
        !editing && (
          <AccountEmpty
            icon="deliveries"
            title="No saved addresses yet"
            description="Save your home or office address for a faster checkout."
          />
        )
      )}
    </>
  );
}
