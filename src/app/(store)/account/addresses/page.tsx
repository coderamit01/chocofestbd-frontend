import { Suspense } from "react";
import { privateMetadata } from "@/lib/seo";
import { AccountHeading } from "@/components/store/account/account-heading";
import { AddressBook } from "@/components/store/account/address-book";
import { getAddressDistricts, getAddressZones, getMyAddresses } from "@/services/store-address.service";

export const metadata = privateMetadata("Saved addresses");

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
