import { Suspense } from "react";
import type { Metadata } from "next";
import { AccountHeading } from "@/components/store/account/account-heading";
import { AddressBook } from "@/components/store/account/address-book";
import { getAddressDistricts, getAddressZones, getMyAddresses } from "@/services/store-address.service";

export const metadata: Metadata = {
  title: "Saved addresses | Chocofest BD",
};

async function AccountAddresses() {
  const [addresses, districts, zones] = await Promise.all([getMyAddresses(), getAddressDistricts(), getAddressZones()]);

  return <AddressBook addresses={addresses} districts={districts} zones={zones} />;
}

export default function AccountAddressesPage() {
  return (
    <Suspense fallback={<AccountHeading title="Saved addresses" />}>
      <AccountAddresses />
    </Suspense>
  );
}
